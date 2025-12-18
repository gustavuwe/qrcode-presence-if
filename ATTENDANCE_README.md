# 📋 Sistema de Registro de Presença

## Como Funciona

1. **Professor gera QR Code** na dashboard
2. **QR Code contém URL** para página de registro
3. **Aluno escaneia** o QR Code com celular
4. **Aluno preenche matrícula** no formulário
5. **Sistema valida** e registra presença automaticamente

## 📱 Para Alunos

### Formato da Matrícula
- **Padrão:** `202210340100XX`
- **Exemplo:** `20221034010001`, `20221034010002`, etc.
- **Total:** 14 dígitos

### Como Registrar Presença

1. Escaneie o QR Code mostrado pelo professor
2. Você será redirecionado para: `http://localhost:5173/presenca/{id}`
3. Digite sua matrícula completa (14 dígitos)
4. Clique em "Registrar Presença"

### Validações Automáticas

✅ **Sistema valida:**
- Matrícula no formato correto
- Aluno pertence à turma da aula
- Presença não foi registrada anteriormente
- QR Code não está expirado (24h após a data da aula)

❌ **Erros comuns:**
- Matrícula inválida
- Aluno de turma diferente
- Presença já registrada
- QR Code expirado

## 👨‍🏫 Para Professores

### Geração de QR Code

Quando você gera um QR Code:
- URL automática é criada: `http://localhost:5173/presenca/{id}`
- QR Code expira 24h após a data da aula
- Você pode ver quantas presenças foram registradas

### Visualizar Lista de Presença

Endpoint disponível (requer autenticação):
```bash
GET /api/attendance/qrcode/{id}/list
```

Retorna:
- Lista de todos os alunos que registraram presença
- Horário de registro de cada aluno
- Informações do aluno (matrícula, nome, turma)

## 🗃️ Estrutura do Banco de Dados

### Student (Aluno)
- `id`: ID único
- `matricula`: Matrícula única (202210340100XX)
- `name`: Nome do aluno
- `turma`: Turma do aluno
- `createdAt`: Data de cadastro

### Attendance (Presença)
- `id`: ID único
- `registeredAt`: Data/hora do registro
- `studentId`: ID do aluno
- `qrCodeId`: ID do QR Code
- **Constraint:** Um aluno só pode registrar presença uma vez por QR Code

### QRCode (Atualizado)
- `expiresAt`: Data de expiração (24h após a aula)
- `attendances`: Lista de presenças registradas

## 🧪 Dados de Teste

O seed cria automaticamente:

### 30 Alunos
- **Turma A:** Matrículas 20221034010001 a 20221034010010
- **Turma B:** Matrículas 20221034010011 a 20221034010020
- **Turma C:** Matrículas 20221034010021 a 20221034010030

### Exemplo de Teste

1. Faça login como professor:
   - Email: professor@example.com
   - Senha: 123456

2. Gere um QR Code para "Turma A"

3. Copie o ID do QR Code da URL gerada

4. Acesse: `http://localhost:5173/presenca/{id}`

5. Teste com matrículas:
   - ✅ `20221034010001` (Turma A - deve funcionar)
   - ✅ `20221034010002` (Turma A - deve funcionar)
   - ❌ `20221034010011` (Turma B - deve dar erro)

## 🔌 API Endpoints

### Públicos (sem autenticação)

#### 1. Buscar informações do QR Code
```bash
GET /api/attendance/qrcode/:id
```

#### 2. Registrar presença
```bash
POST /api/attendance/qrcode/:id/register
Body: { "matricula": "20221034010001" }
```

### Protegidos (requer JWT)

#### 3. Listar presenças de um QR Code
```bash
GET /api/attendance/qrcode/:id/list
Headers: { "Authorization": "Bearer {token}" }
```

## 🎨 Interface

### Página de Registro de Presença

**Mostra:**
- Informações da aula (turma, descrição, professor, data)
- Total de presenças registradas
- Formulário com campo de matrícula
- Feedback visual (sucesso/erro)

**Design:**
- Gradient background (azul/indigo)
- Card centralizado e responsivo
- Ícones de status (CheckCircle, XCircle)
- Loading states
- Mensagens de erro/sucesso claras

## 🚀 Melhorias Futuras

- [ ] Scanner de QR Code integrado (câmera)
- [ ] Geolocalização (validar presença no local)
- [ ] Dashboard de analytics para professores
- [ ] Exportar lista de presença (CSV/PDF)
- [ ] Notificações em tempo real
- [ ] Relatórios de frequência por aluno

