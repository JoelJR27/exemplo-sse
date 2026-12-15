import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { API_URL } from "../utils/api-url";
import { buscarEnquete, registrarVoto } from "../services/enquete";
import type { Enquete } from "../types/enquete";



const ENQUETE_QUERY_KEY = ["enquete"];

type ConnectionStatus = "connecting" | "connected" | "reconnecting";

export function useEnquete() {
  const queryClient = useQueryClient();

  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>("connecting");

  // Busca o estado inicial.
  const enqueteQuery = useQuery({
    queryKey: ENQUETE_QUERY_KEY,
    queryFn: buscarEnquete,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });

  // Estabelece a conexão SSE após a consulta inicial.
  useEffect(() => {
    if (!enqueteQuery.isSuccess) return;

    const source = new EventSource(`${API_URL}/parciais`);

    source.onopen = () => {
      setConnectionStatus("connected");
    };

    source.onmessage = (event: MessageEvent<string>) => {
      try {
        const novaEnquete: Enquete = JSON.parse(event.data);

        // Atualiza diretamente o cache do TanStack Query.
        queryClient.setQueryData(ENQUETE_QUERY_KEY, novaEnquete);
      } catch (error) {
        console.error("Erro ao interpretar evento SSE:", error);
      }
    };

    source.onerror = () => {
      setConnectionStatus("reconnecting");
    };

    return () => {
      source.close();
    };
  }, [enqueteQuery.isSuccess, queryClient]);

  // Registra o voto.
  const votoMutation = useMutation({
    mutationFn: registrarVoto,
  });

  return {
    enquete: enqueteQuery.data,
    isLoading: enqueteQuery.isLoading,
    isError: enqueteQuery.isError,
    error: enqueteQuery.error,

    votar: votoMutation.mutateAsync,
    isVoting: votoMutation.isPending,
    voteError: votoMutation.error,

    connectionStatus,
  };
}
