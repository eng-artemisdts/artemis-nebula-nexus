# API WebSocket – NestJS

API NestJS com WebSocket (Socket.IO) para conectar ao frontend Nebula. Roda HTTP e WebSocket na mesma porta (3000).

## Desenvolvimento

```bash
npm install
npm run start:dev
```

- **Health**: http://localhost:3000/health  
- **WebSocket**: path `/ws` (Socket.IO)

## Produção (Docker)

```bash
docker build -t nebula-ws-api .
docker run -p 3000:3000 nebula-ws-api
```

## Eventos do WebSocket

- `ping` → resposta `pong` com timestamp  
- `message` → envia `{ text: string }`, recebe echo

Deploy na AWS: veja [../docs/PASSO_A_PASSO_AWS_WEBSOCKET.md](../docs/PASSO_A_PASSO_AWS_WEBSOCKET.md).
