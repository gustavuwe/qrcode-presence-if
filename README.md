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
npx prisma migrate dev
npx prisma generate
```

3. **Inicie o backend:**

```bash
cd backend
pnpm dev
```

4. **Configure o frontend:**

```bash
cd frontend
pnpm install
```

5. **Inicie o frontend:**

```bash
cd frontend
pnpm dev
```

## 📊 Seed do Banco de Dados

Para popular o banco com dados de teste:

1. Com o servidor backend rodando, execute:

```bash
curl -X POST http://localhost:3000/api/seed
```

Ou use o comando rápido:

```bash
cd backend && pnpm seed:api
```

### 👤 Credenciais de Teste

- **Email:** professor@example.com | **Senha:** 123456
- **Email:** professora@example.com | **Senha:** 123456

## 🐳 Docker

O PostgreSQL roda em um container Docker:

```bash
# Iniciar
docker-compose up -d

# Parar
docker-compose down

# Ver logs
docker-compose logs -f postgres

# Resetar (apaga todos os dados)
docker-compose down -v
```

## 📋 Sistema de Presença

Quando um professor gera um QR Code, ele contém uma URL para registro de presença:

- Alunos escaneiam o QR Code
- São direcionados para `/presenca/{id}`
- Preenchem a matrícula (formato: `202210340100XX`)
- Sistema valida e registra presença automaticamente

**Veja:** [ATTENDANCE_README.md](ATTENDANCE_README.md) para detalhes completos

## 📁 Estrutura

```
qrcode-presence/
├── backend/          # API Fastify + Prisma + PostgreSQL
│   ├── src/
│   │   ├── lib/      # Configurações (Prisma)
│   │   ├── routes/   # Rotas da API
│   │   └── index.ts  # Entrada
│   └── prisma/       # Schema e migrations
├── frontend/         # React + Vite + TailwindCSS + shadcn/ui
│   └── src/
│       ├── components/  # Componentes React
│       └── lib/         # Utilitários
└── docker-compose.yml   # PostgreSQL
```

## 🔧 URLs

- **Backend API:** http://localhost:3000
- **Frontend:** http://localhost:5173
- **PostgreSQL:** localhost:5432

## 📦 Tecnologias

### Backend

- Fastify
- Prisma 7 (PostgreSQL)
- JWT Authentication
- bcryptjs
- QR Code generation

### Frontend

- React + TypeScript
- Vite
- TailwindCSS
- shadcn/ui
- React Router
- Recharts (analytics)

## 🔐 Autenticação

A API usa JWT para autenticação. Rotas protegidas requerem o header:

```
Authorization: Bearer <token>
```
