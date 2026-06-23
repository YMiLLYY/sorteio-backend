# Etapa 1: dependências
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

# Etapa 2: imagem final leve
FROM node:20-alpine
WORKDIR /app

# Copia dependências já instaladas
COPY --from=deps /app/node_modules ./node_modules

# Copia o código-fonte
COPY src ./src
COPY package.json ./

# Usuário não-root por segurança
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser

EXPOSE 3001

CMD ["node", "src/app.js"]
