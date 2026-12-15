import type { OpcaoDeVoto } from "../types/enquete";
import { useEnquete } from "../hooks/useEnquete";

function PollOption({
  name,
  votes,
  percentage,
  disabled,
  onVote,
}: {
  name: string;
  votes: number;
  percentage: number;
  disabled: boolean;
  onVote: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onVote}
      disabled={disabled}
      aria-label={`Votar em ${name}. ${percentage}% dos votos, ${votes} votos.`}
      className="group w-full rounded-xl border border-[#DADDD7] bg-white p-4 text-left transition-colors duration-200 hover:border-[#82988A] hover:bg-[#F0F4F0] active:bg-[#E8EEE9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315D4C] focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-65 disabled:hover:border-[#DADDD7] disabled:hover:bg-white"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-base font-semibold text-[#172D27]">{name}</span>

        <span className="shrink-0 text-lg font-bold tabular-nums text-[#172D27]">
          {percentage}%
        </span>
      </div>

      <div
        className="mt-3 h-2 overflow-hidden rounded-full bg-[#E7EBE6]"
        role="progressbar"
        aria-label={`Percentual de votos de ${name}`}
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-[#315D4C] transition-[width] duration-500 ease-out motion-reduce:transition-none"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-xs text-[#68736B] tabular-nums">
          {votes} {votes === 1 ? "voto" : "votos"}
        </span>

        <span className="text-xs font-medium text-[#315D4C] transition-colors group-hover:text-[#172D27]">
          {disabled ? "Enviando..." : "Votar nesta opção"}
        </span>
      </div>
    </button>
  );
}

function PollSkeleton() {
  return (
    <div
      className="animate-pulse space-y-4"
      aria-label="Carregando enquete"
      role="status"
    >
      <span className="sr-only">Carregando enquete...</span>

      <div className="h-4 w-28 rounded bg-[#E2E6E0]" />
      <div className="h-9 w-4/5 rounded bg-[#E2E6E0]" />
      <div className="h-4 w-full rounded bg-[#E2E6E0]" />

      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="h-28 rounded-xl border border-[#DADDD7] bg-white"
        />
      ))}
    </div>
  );
}

export function EnquetePage() {
  const { enquete, isLoading, isError, error, votar, isVoting, voteError } =
    useEnquete();

  async function handleVote(optionName: string) {
    try {
      await votar(optionName);
    } catch {
      // O erro é apresentado através de voteError.
    }
  }

  const totalVotes = enquete?.totalDeVotos ?? 0;
  const options: OpcaoDeVoto[] = enquete?.valores ?? [];

  function getPercentage(votes: number) {
    if (totalVotes === 0) return 0;

    return Math.round((votes / totalVotes) * 100);
  }

  const getErrorMessage = (value: unknown) => {
    if (value instanceof Error) return value.message;
    return "Não foi possível concluir a operação.";
  };

  return (
    <main className="min-h-screen bg-[#F7F7F4] px-4 py-8 text-[#172D27] sm:px-6 sm:py-12 flex items-center">
      <div className="mx-auto w-full max-w-170">
        <h1 className="font-sans text-3xl text-[#68736B] py-6">
          Quem vence o brasileirão?
        </h1>
        <section aria-labelledby="poll-title">
          {isLoading && <PollSkeleton />}
          {/* Erro na consulta inicial */}
          {!isLoading && isError && (
            <div
              className="rounded-xl border border-red-200 bg-red-50 p-5"
              role="alert"
            >
              <p className="font-semibold text-red-900">
                Não foi possível carregar a enquete.
              </p>

              <p className="mt-2 text-sm text-red-800">
                {getErrorMessage(error)}
              </p>
            </div>
          )}

          {/* Enquete vazia */}
          {!isLoading && !isError && options.length === 0 && (
            <div className="rounded-xl border border-dashed border-[#BFC8BE] px-5 py-12 text-center">
              <p className="font-semibold text-[#172D27]">
                Nenhuma opção disponível.
              </p>

              <p className="mt-2 text-sm text-[#68736B]">
                Ainda não existem opções cadastradas nesta enquete.
              </p>
            </div>
          )}

          {/* Opções */}
          {!isLoading && !isError && options.length > 0 && (
            <>
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#68736B]">
                  Resultado parcial
                </span>

                <span className="text-xs text-[#68736B]">
                  {options.length} opções
                </span>
              </div>

              <div className="space-y-3">
                {options.map((option) => (
                  <PollOption
                    key={option.nome}
                    name={option.nome}
                    votes={option.votos}
                    percentage={getPercentage(option.votos)}
                    disabled={isVoting}
                    onVote={() => handleVote(option.nome)}
                  />
                ))}
              </div>

              {/* Feedback do voto */}
              {voteError && (
                <div
                  className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3"
                  role="alert"
                >
                  <p className="text-sm text-red-800">
                    {getErrorMessage(voteError)}
                  </p>
                </div>
              )}

              {/* Resumo */}
              <footer className="mt-8 flex items-end justify-between gap-4 border-t border-[#DADDD7] pt-6">
                <div>
                  <p
                    className="
                    text-3xl font-bold tracking-tight tabular-nums text-[#172D27]"
                  >
                    {totalVotes.toLocaleString("pt-BR")}
                  </p>

                  <p className="mt-1 text-xs text-[#68736B]">
                    Votos registrados
                  </p>
                </div>

                <p className="text-right text-xsleading-5 text-[#68736B]">
                  Resultados atualizados em tempo real.
                </p>
              </footer>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
