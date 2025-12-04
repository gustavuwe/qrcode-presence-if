# QR Code Presence

Sistema de geração e gerenciamento de QR Codes para controle de presença.

## 🚀 Início Rápido

### Pré-requisitos

- Docker e Docker Compose
- Node.js 18+
- pnpm

### Configuração

1. **Inicie o banco de dados PostgreSQL:**

```bash
docker-compose up -d
```

2. **Configure o backend:**

```bash
cd backend
pnpm install
```

O arquivo `.env` já está configurado com a conexão do PostgreSQL.

3. **Execute as migrations:**

```bash
cd backend
npx prisma migrate dev
npx prisma generate
```

4. **Inicie o backend:**

```bash
cd backend
pnpm dev
```

5. **Inicie o frontend:**

```bash
cd frontend
pnpm install
pnpm dev
```

## 📊 Seed do Banco de Dados

Para popular o banco com dados de teste:

1. Com o servidor rodando: `curl -X POST http://localhost:3000/api/seed`

Ou use: `cd backend && pnpm seed:api`

## 🐳 Docker

O PostgreSQL roda em um container Docker. Para gerenciar:

- Iniciar: `docker-compose up -d`
- Parar: `docker-compose down`
- Ver logs: `docker-compose logs -f postgres`
- Remover volumes: `docker-compose down -v`

## 📁 Estrutura

```
qrcode-presence/
├── backend/          # API Fastify + Prisma + PostgreSQL
├── frontend/         # React + Vite + TailwindCSS + shadcn/ui
└── docker-compose.yml # PostgreSQL container
```

