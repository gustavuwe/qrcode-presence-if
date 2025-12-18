# Backend - QR Code Presence API

## 🚀 Início Rápido

### Pré-requisitos

- Docker e Docker Compose
- Node.js 18+
- pnpm

### Configuração

1. **Inicie o banco de dados PostgreSQL:**

```bash
# Na raiz do projeto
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

4. **Inicie o servidor:**

```bash
cd backend
pnpm dev
```

O servidor estará disponível em `http://localhost:3000`

## 📊 Seed do Banco de Dados

Para popular o banco com dados de teste:

1. Inicie o servidor: `pnpm dev`
2. Em outro terminal, execute: `curl -X POST http://localhost:3000/api/seed`

Ou use o atalho: `pnpm seed:api`

### Usuários criados no seed:

- **Email:** professor@example.com | **Senha:** 123456
- **Email:** professora@example.com | **Senha:** 123456

## 🐳 Docker

O PostgreSQL roda em um container Docker. Para gerenciar:

- Iniciar: `docker-compose up -d`
- Parar: `docker-compose down`
- Ver logs: `docker-compose logs -f postgres`
- Remover volumes: `docker-compose down -v`

## 📝 Estrutura

```
backend/
├── src/
│   ├── lib/
│   │   └── prisma.ts      # Cliente Prisma
│   ├── routes/
│   │   ├── auth.ts        # Rotas de autenticação
│   │   ├── qrcode.ts      # Rotas de QR code
│   │   └── seed.ts        # Rota de seed
│   └── index.ts           # Entrada da aplicação
├── prisma/
│   ├── schema.prisma      # Schema do banco
│   └── migrations/        # Migrations do Prisma
└── package.json
```

## 🔐 Variáveis de Ambiente

O arquivo `.env` está configurado com:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/qrcode_presence?schema=public"
```

## 🔧 Scripts Disponíveis

- `pnpm dev` - Inicia o servidor em modo desenvolvimento
- `pnpm build` - Compila o TypeScript
- `pnpm start` - Inicia o servidor compilado
- `pnpm seed:api` - Executa o seed via API (requer servidor rodando)
