# Sorteio Backend

API REST para sorteio de números entre 1 e 10000, com histórico persistido em PostgreSQL.

## Tecnologias

- Node.js 20
- Express 4
- PostgreSQL 15
- Docker + Docker Compose

## Como rodar localmente

1. Copie o arquivo de variáveis de ambiente:

```bash
cp .env.example .env
```

2. Instale as dependências:

```bash
npm install
```

3. Suba o banco de dados (via Docker):

```bash
docker run -d \
  --name sorteio-db \
  -e POSTGRES_USER=sorteio_user \
  -e POSTGRES_PASSWORD=sorteio_pass \
  -e POSTGRES_DB=sorteio_db \
  -p 5432:5432 \
  postgres:15-alpine
```

4. Inicie o servidor:

```bash
npm run dev
```

A API estará disponível em `http://localhost:3001`.

## Como rodar com Docker

```bash
docker build -t sorteio-backend .
docker run -p 3001:3001 --env-file .env sorteio-backend
```

Para rodar tudo junto (frontend + backend + banco), use o `docker-compose.yml` na raiz do projeto.

## Endpoints da API

| Método | Rota                | Descrição                     |
|--------|---------------------|-------------------------------|
| GET    | /api/sorteios       | Lista todo o histórico        |
| GET    | /api/sorteios/:id   | Busca um sorteio pelo ID      |
| POST   | /api/sorteios       | Realiza um novo sorteio       |
| DELETE | /api/sorteios/:id   | Remove um item do histórico   |
| DELETE | /api/sorteios       | Limpa todo o histórico        |
| GET    | /health             | Health check da API           |

### Exemplo de requisição (POST /api/sorteios)

```json
{
  "faixa_min": 1,
  "faixa_max": 10000
}
```

### Exemplo de resposta

```json
{
  "data": {
    "id": 1,
    "numero": 4782,
    "faixa_min": 1,
    "faixa_max": 10000,
    "created_at": "2025-01-01T12:00:00.000Z"
  }
}
```

## Estrutura de pastas

```
src/
├── controllers/   # Recebe requisições HTTP e chama os serviços
├── services/      # Regras de negócio (validações, lógica do sorteio)
├── repositories/  # Acesso ao banco de dados
├── routes/        # Definição das rotas Express
├── db/            # Conexão e inicialização do PostgreSQL
├── middlewares/   # Tratamento de erros
└── app.js         # Ponto de entrada da aplicação
```

## Comunicação com o Frontend

O backend aceita requisições do frontend via CORS. Configure a variável `CORS_ORIGIN` no `.env` com a URL do frontend (ex: `http://localhost:3000`).

Na rede Docker, o backend é acessível pelo hostname `backend` na porta `3001`.
