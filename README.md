# Sorteio Backend

API REST para sorteio de numeros entre 1 e 10.000, com historico persistido em PostgreSQL.

## Tecnologias

- Node.js 20
- Express 4
- PostgreSQL 15
- Docker + Docker Compose

## Como rodar localmente

1. Copie o arquivo de variaveis de ambiente:

```bash
cp .env.example .env
```

2. Instale as dependencias:

```bash
npm install
```

3. Suba o banco de dados com Docker:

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

A API ficara disponivel em:

```text
http://localhost:3001
```

## Como rodar com Docker

```bash
docker build -t sorteio-backend .
docker run -p 3001:3001 --env-file .env sorteio-backend
```

Para rodar tudo junto, frontend, backend e banco, use o `docker-compose.yml` na raiz do projeto backend.

## Endpoints da API

| Metodo | Rota | Descricao |
|--------|------|-----------|
| GET | `/api/sorteios` | Lista todo o historico |
| GET | `/api/sorteios/:id` | Busca um sorteio pelo ID |
| POST | `/api/sorteios` | Realiza um novo sorteio |
| DELETE | `/api/sorteios/:id` | Remove um item do historico |
| DELETE | `/api/sorteios` | Limpa todo o historico |
| GET | `/health` | Verifica se a API esta ativa |

### Exemplo de requisicao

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

```text
src/
  controllers/    Recebe requisicoes HTTP e chama os servicos
  services/       Regras de negocio, validacoes e logica do sorteio
  repositories/   Acesso ao banco de dados
  routes/         Definicao das rotas Express
  db/             Conexao e inicializacao do PostgreSQL
  middlewares/    Tratamento de erros
  app.js          Ponto de entrada da aplicacao
```

## Comunicacao com o frontend

O backend aceita requisicoes do frontend via CORS. Configure a variavel `CORS_ORIGIN` no arquivo `.env` com a URL do frontend, por exemplo:

```text
http://localhost:3000
```

Na rede Docker, o backend fica acessivel pelo hostname `backend` na porta `3001`.

## Documentacao do projeto

### Clareza do README

Este README documenta o backend do sistema de sorteio. Ele apresenta as tecnologias utilizadas, os passos para executar o projeto localmente, a forma de execucao com Docker, os endpoints da API, a estrutura de pastas e a comunicacao com o frontend.

O objetivo da documentacao e facilitar o entendimento do projeto por qualquer pessoa que acesse o repositorio no GitHub.

### Facilidade de execucao do projeto

Para executar o backend localmente, basta seguir a sequencia abaixo:

```bash
cp .env.example .env
npm install
npm run dev
```

Antes de iniciar a API, o banco PostgreSQL precisa estar ativo. Ele pode ser iniciado com Docker:

```bash
docker run -d \
  --name sorteio-db \
  -e POSTGRES_USER=sorteio_user \
  -e POSTGRES_PASSWORD=sorteio_pass \
  -e POSTGRES_DB=sorteio_db \
  -p 5432:5432 \
  postgres:15-alpine
```

Depois disso, acesse a API em:

```text
http://localhost:3001
```

### Versionamento no GitHub

O projeto foi publicado no GitHub no repositorio:

```text
https://github.com/YMiLLYY/sorteio-backend.git
```

Foi utilizada a branch `dev` para armazenar o projeto completo. Alem disso, foram criadas branches separadas para cada arquivo, com o objetivo de demonstrar o versionamento individual dos arquivos.

| Branch | Arquivo |
|--------|---------|
| `dev` | Projeto backend completo |
| `arquivo-env-example` | `.env.example` |
| `arquivo-gitignore` | `.gitignore` |
| `arquivo-docker-compose` | `docker-compose.yml` |
| `arquivo-dockerfile` | `Dockerfile` |
| `arquivo-package-json` | `package.json` |
| `arquivo-readme` | `README.md` |
| `arquivo-app-js` | `src/app.js` |
| `arquivo-db-init-js` | `src/db/init.js` |
| `arquivo-db-connection-js` | `src/db/connection.js` |
| `arquivo-route-sorteio-js` | `src/routes/sorteio.js` |
| `arquivo-repository-sorteio-js` | `src/repositories/sorteioRepository.js` |
| `arquivo-error-handler-js` | `src/middlewares/errorHandler.js` |
| `arquivo-controller-sorteio-js` | `src/controllers/sorteioController.js` |
| `arquivo-service-sorteio-js` | `src/services/sorteioService.js` |

As branches foram publicadas no GitHub usando o GitHub Desktop.
