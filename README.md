# SSE

Essa é uma aplicação simples para demonstrar a utilização de SSE (Server-Sent Events).

## Sumário

- [O que é SSE?](#o-que-é-sse)
- [Exemplo de uso](#exemplo-de-uso)
- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Como subir a aplicação](#como-subir-a-aplicação)

### O que é SSE?

SSE (Server-Sent Events) é uma tecnologia que permite que um servidor envie atualizações automáticas para o navegador do cliente através de uma conexão HTTP persistente. Diferente do WebSocket, que permite comunicação bidirecional, o SSE é unidirecional, ou seja, o servidor envia dados para o cliente, mas o cliente não pode enviar dados de volta através da mesma conexão.

SSE é útil para aplicações que precisam de atualizações em tempo real, como notificações, feeds de notícias, ou qualquer outro tipo de informação que precise ser atualizada constantemente sem a necessidade de o cliente fazer requisições repetidas ao servidor.

### Exemplo de uso

A aplicação de exemplo consiste em uma enquete que utilizando SSE atualiza as parciais em tempo real.

A aplicação é dividida em duas partes:

- Backend: Responsável por gerenciar a lógica da enquete e enviar atualizações para os clientes conectados.
- Frontend: Responsável por exibir a enquete e as atualizações em tempo real

### Tecnologias utilizadas

**Backend:**

[![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

**Frontend:**

[![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Tanstack Query](https://img.shields.io/badge/TanStack_Query-FF4154?logo=tanstack&logoColor=white)](https://tanstack.com/query/v4)

### Como subir a aplicação

1. Clone o repositório

```bash
git clone https://github.com/JoelJR27/exemplo-sse.git
```

2. Acesse o diretório do projeto

```bash
cd exemplo-sse
```

3. Instale as dependências tanto do backend quanto do frontend

```bash
cd backend && npm install && cd ../frontend && npm install
```

4. Inicie o backend e o frontend em terminais separados

```bash
cd backend && npm run dev
```

```bash
cd frontend && npm run dev
```

5. Por fim, acesse a aplicação no navegador
