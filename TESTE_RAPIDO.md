# 🚀 Teste Rápido - Sistema Completo

## ✅ Correções Aplicadas

1. ✅ Token unificado para `"token"` em todos os componentes
2. ✅ QR Code agora retorna a imagem correta (`qrCodeImage`)
3. ✅ Valores das turmas corrigidos para "Turma A", "Turma B", etc.

## 📋 Passo a Passo

### 1. Verificar Serviços Rodando

**Backend:**
```bash
cd backend
pnpm dev
```
Deve estar em: http://localhost:3000

**Frontend:**
```bash
cd frontend  
pnpm dev
```
Deve estar em: http://localhost:5173

### 2. Popular Banco de Dados

```bash
curl -X POST http://localhost:3000/api/seed
```

**Resultado esperado:**
```json
{
  "success": true,
  "stats": {
    "totalUsers": 2,
    "totalQRCodes": 7,
    "totalStudents": 30
  }
}
```

### 3. Testar Login

1. Acesse: http://localhost:5173
2. Será redirecionado para: http://localhost:5173/signin
3. Faça login:
   - **Email:** professor@example.com
   - **Senha:** 123456
4. Você será redirecionado para a dashboard

### 4. Gerar QR Code

1. Na dashboard, clique em **"Gerar QR Code"**
2. Preencha o formulário:
   - **Turma:** Turma A
   - **Quantidade de aulas:** 2
   - **Descrição:** Aula de Matemática
   - **Data:** Selecione hoje ou amanhã
3. Clique em **"Gerar QR Code"**
4. ✅ Um QR Code grande deve aparecer na tela

### 5. Testar Registro de Presença

**Método 1: Via QR Code**
1. Escaneie o QR Code com celular
2. Será redirecionado para página de presença

**Método 2: Manualmente**
1. Abra o console do navegador (F12)
2. Procure pelo ID do QR Code gerado (no response da API)
3. Acesse: `http://localhost:5173/presenca/{ID}`
4. Digite uma matrícula: `20221034010001`
5. Clique em "Registrar Presença"
6. ✅ Deve aparecer "Presença registrada com sucesso!"

### 6. Ver Analytics

1. Volte para a dashboard
2. Você verá gráficos com:
   - Distribuição por turma (Pizza)
   - QR Codes ao longo do tempo (Linha)
   - Aulas por turma (Barra)

## 🧪 Testes de Validação

### ✅ Deve Funcionar:
```bash
# Login
curl -X POST http://localhost:3000/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{"email":"professor@example.com","password":"123456"}'

# Gerar QR Code (pegue o token do login acima)
curl -X POST http://localhost:3000/api/qrcode/generate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {SEU_TOKEN}" \
  -d '{
    "turma":"Turma A",
    "quantidadeAulas":2,
    "descricaoAulas":"Teste",
    "data":"2024-12-25T10:00:00.000Z"
  }'

# Registrar presença (use o ID do QR Code gerado)
curl -X POST http://localhost:3000/api/attendance/qrcode/{ID}/register \
  -H "Content-Type: application/json" \
  -d '{"matricula":"20221034010001"}'
```

### ❌ Deve Dar Erro:
```bash
# Matrícula inválida
curl -X POST http://localhost:3000/api/attendance/qrcode/{ID}/register \
  -H "Content-Type: application/json" \
  -d '{"matricula":"123"}'

# Presença duplicada (tente registrar 2x a mesma matrícula)
curl -X POST http://localhost:3000/api/attendance/qrcode/{ID}/register \
  -H "Content-Type: application/json" \
  -d '{"matricula":"20221034010001"}'
```

## 📱 Fluxo Completo (Professor + Aluno)

### Como Professor:
1. ✅ Login
2. ✅ Gerar QR Code
3. ✅ Mostrar QR Code na tela/projetor
4. ✅ Ver analytics

### Como Aluno:
1. ✅ Escanear QR Code
2. ✅ Preencher matrícula
3. ✅ Confirmar presença
4. ✅ Ver mensagem de sucesso

## 🎯 Checklist Final

- [ ] Backend rodando (porta 3000)
- [ ] Frontend rodando (porta 5173)
- [ ] PostgreSQL rodando (Docker)
- [ ] Seed executado com sucesso
- [ ] Login funcionando
- [ ] Geração de QR Code funcionando
- [ ] QR Code aparecendo na tela
- [ ] Registro de presença funcionando
- [ ] Analytics aparecendo

## ⚠️ Problemas Comuns

### Backend não inicia
```bash
# Verificar porta 3000
lsof -ti:3000 | xargs kill -9

# Reiniciar
cd backend && pnpm dev
```

### Frontend não carrega
```bash
# Limpar cache do Vite
cd frontend
rm -rf node_modules/.vite
pnpm dev
```

### Erro de autenticação
- Verifique se está usando `localStorage.getItem("token")`
- Não `"auth_token"`

### QR Code não aparece
- Verifique o console do navegador (F12)
- Token deve estar presente
- Backend deve estar respondendo na porta 3000

## 🎉 Tudo Funcionando?

Se todos os passos funcionaram, você tem:
- ✅ Sistema de autenticação completo
- ✅ Geração de QR Codes
- ✅ Registro de presença via QR Code
- ✅ Dashboard com analytics
- ✅ 30 alunos cadastrados para teste
- ✅ Validações de turma e matrícula
- ✅ Sistema totalmente funcional!

