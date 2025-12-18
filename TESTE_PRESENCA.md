# 🧪 Como Testar o Sistema de Presença

## 1️⃣ Preparar o Ambiente

### Iniciar Backend
```bash
cd backend
pnpm dev
```

### Iniciar Frontend
```bash
cd frontend
pnpm dev
```

### Popular o Banco
```bash
curl -X POST http://localhost:3000/api/seed
```

## 2️⃣ Fluxo de Teste Completo

### Passo 1: Login como Professor
1. Acesse: http://localhost:5173
2. Faça login:
   - **Email:** professor@example.com
   - **Senha:** 123456

### Passo 2: Gerar QR Code
1. Clique em "Gerar QR Code"
2. Preencha o formulário:
   - **Turma:** Turma A
   - **Quantidade de aulas:** 2
   - **Descrição:** Aula de Matemática
   - **Data:** Escolha uma data
3. Clique em "Gerar QR Code"
4. Um QR Code grande aparecerá na tela

### Passo 3: Copiar URL do QR Code
O QR Code contém uma URL no formato:
```
http://localhost:5173/presenca/{ID_DO_QRCODE}
```

**Para encontrar o ID:**
- Olhe no console do navegador (F12)
- Ou inspecione a resposta da API ao gerar o QR Code
- O ID aparece no retorno como `qrCodeId`

### Passo 4: Simular Aluno Escaneando QR Code
1. Abra uma **aba anônima** ou **outro navegador**
2. Acesse: `http://localhost:5173/presenca/{ID_DO_QRCODE}`
3. Você verá a página de registro de presença

### Passo 5: Registrar Presença
Digite uma matrícula de teste da **Turma A**:
- ✅ `20221034010001`
- ✅ `20221034010002`
- ✅ `20221034010003`
... até `20221034010010`

Clique em **"Registrar Presença"**

### Resultado Esperado: ✅ SUCESSO
Você verá:
- ✅ Ícone verde de sucesso
- ✅ Mensagem "Presença registrada com sucesso!"
- ✅ Detalhes da aula
- ✅ Botão para registrar outra presença

## 3️⃣ Testar Validações

### ❌ Aluno de Turma Diferente
Digite uma matrícula da Turma B no QR Code da Turma A:
```
20221034010011
```

**Resultado:** Erro "Esta presença é para a Turma A, mas você está cadastrado na Turma B"

### ❌ Presença Duplicada
Tente registrar a mesma matrícula duas vezes:
```
20221034010001
```

**Resultado:** Erro "Presença já registrada para este aluno nesta aula"

### ❌ Matrícula Inválida
Digite uma matrícula com formato errado:
```
123456
```

**Resultado:** Erro "Matrícula inválida. Formato esperado: 202210340100XX"

## 4️⃣ Testar via API (cURL)

### Buscar Info do QR Code
```bash
curl http://localhost:3000/api/attendance/qrcode/{ID}
```

### Registrar Presença
```bash
curl -X POST http://localhost:3000/api/attendance/qrcode/{ID}/register \
  -H "Content-Type: application/json" \
  -d '{"matricula":"20221034010001"}'
```

### Listar Presenças (requer token)
```bash
# 1. Fazer login e pegar token
TOKEN=$(curl -X POST http://localhost:3000/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{"email":"professor@example.com","password":"123456"}' \
  | jq -r '.token')

# 2. Listar presenças
curl http://localhost:3000/api/attendance/qrcode/{ID}/list \
  -H "Authorization: Bearer $TOKEN"
```

## 5️⃣ Verificar no Console

### Backend (Terminal)
Você verá logs de:
- ✅ Criação de estudantes automática
- ✅ Registro de presenças
- ✅ Validações bem-sucedidas
- ❌ Erros de validação

### Frontend (Browser Console F12)
Você verá:
- Requisições para a API
- Respostas de sucesso/erro
- Estado do componente

## 📊 Dados de Teste Criados pelo Seed

### Professores
- professor@example.com (Senha: 123456)
- professora@example.com (Senha: 123456)

### Alunos (30 no total)
- **Turma A:** 20221034010001 até 20221034010010
- **Turma B:** 20221034010011 até 20221034010020
- **Turma C:** 20221034010021 até 20221034010030

### QR Codes
7 QR codes são criados automaticamente para diferentes turmas e datas

## 🎯 Casos de Teste Recomendados

### ✅ Cenários Positivos
1. Registrar presença com matrícula válida da turma correta
2. Múltiplos alunos da mesma turma registrando presença
3. Ver informações do QR Code sem autenticação
4. Auto-criação de aluno não cadastrado (da turma correta)

### ❌ Cenários Negativos
1. Matrícula de turma diferente
2. Matrícula inválida (formato errado)
3. Presença duplicada
4. QR Code inexistente
5. QR Code expirado (24h após a data da aula)

## 🚀 Próximos Passos

Após testar, você pode:
1. Integrar scanner de QR Code real (usar biblioteca como `react-qr-reader`)
2. Adicionar geolocalização para validar presença no local
3. Criar dashboard para professor ver lista de presenças em tempo real
4. Exportar lista de presença para PDF/Excel
5. Adicionar notificações push

