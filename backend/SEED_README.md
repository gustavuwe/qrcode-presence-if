# Seed do Banco de Dados

## ⚠️ IMPORTANTE: Use a rota de API

O seed via script (`pnpm seed`) requer configuração adicional do Prisma 7. **A forma mais fácil é usar a rota de API:**

### Executar o seed (Recomendado):

1. **Inicie o servidor backend:**
```bash
cd backend
pnpm dev
```

2. **Em outro terminal, execute:**
```bash
curl -X POST http://localhost:3000/api/seed
```

Ou use qualquer cliente HTTP (Postman, Insomnia, Thunder Client, etc.) para fazer uma requisição POST para:
```
POST http://localhost:3000/api/seed
```

### Credenciais de teste criadas:

1. **Professor João Silva**
   - Email: `professor@example.com`
   - Senha: `123456`

2. **Professora Maria Santos**
   - Email: `professora@example.com`
   - Senha: `123456`

### Dados criados:

- **2 usuários** com senha `123456`
- **7 QR codes** distribuídos entre os usuários:
  - **Turma A**: 4 QR codes (Matemática e História)
  - **Turma B**: 2 QR codes (Física)
  - **Turma C**: 1 QR code (Química)
  - **Turma D**: 1 QR code (Biologia)

Os QR codes estão distribuídos entre diferentes datas (01/12 a 05/12) para facilitar a visualização dos gráficos na dashboard.

### Resposta da API:

A rota retorna um JSON com:
```json
{
  "success": true,
  "message": "Seed executado com sucesso!",
  "stats": {
    "totalUsers": 2,
    "totalQRCodes": 7
  },
  "credentials": {
    "user1": {
      "email": "professor@example.com",
      "password": "123456"
    },
    "user2": {
      "email": "professora@example.com",
      "password": "123456"
    }
  }
}
```
