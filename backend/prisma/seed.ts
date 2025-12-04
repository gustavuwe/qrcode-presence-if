// Use a rota de API em vez deste script
// Execute: curl -X POST http://localhost:3000/api/seed
// Ou inicie o servidor e use a rota /api/seed

import prisma from "../src/lib/prisma";
import bcrypt from "bcryptjs";

async function main() {
  console.log("🌱 Iniciando seed do banco de dados...");
  console.log("⚠️  Nota: Se encontrar erros, use a rota de API: POST http://localhost:3000/api/seed");

  // Limpar dados existentes
  console.log("🧹 Limpando dados existentes...");
  await prisma.qRCode.deleteMany({});
  await prisma.user.deleteMany({});

  // Criar usuários de exemplo
  const password = await bcrypt.hash("123456", 10);

  const user1 = await prisma.user.create({
    data: {
      email: "professor@example.com",
      name: "Professor João Silva",
      password: password,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Joao",
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: "professora@example.com",
      name: "Professora Maria Santos",
      password: password,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
    },
  });

  console.log("✅ Usuários criados:", { user1: user1.email, user2: user2.email });

  // Criar QR codes de exemplo
  const qrCodesData = [
    {
      turma: "Turma A",
      quantidadeAulas: 4,
      descricaoAulas: "Aulas de Matemática - Álgebra Linear",
      data: new Date("2024-12-01"),
      qrCodeData: JSON.stringify({
        turma: "Turma A",
        quantidadeAulas: 4,
        descricaoAulas: "Aulas de Matemática - Álgebra Linear",
        data: new Date("2024-12-01").toISOString(),
        timestamp: new Date().toISOString(),
      }),
      userId: user1.id,
    },
    {
      turma: "Turma B",
      quantidadeAulas: 2,
      descricaoAulas: "Aulas de Física - Mecânica",
      data: new Date("2024-12-02"),
      qrCodeData: JSON.stringify({
        turma: "Turma B",
        quantidadeAulas: 2,
        descricaoAulas: "Aulas de Física - Mecânica",
        data: new Date("2024-12-02").toISOString(),
        timestamp: new Date().toISOString(),
      }),
      userId: user1.id,
    },
    {
      turma: "Turma A",
      quantidadeAulas: 3,
      descricaoAulas: "Aulas de Matemática - Cálculo Diferencial",
      data: new Date("2024-12-03"),
      qrCodeData: JSON.stringify({
        turma: "Turma A",
        quantidadeAulas: 3,
        descricaoAulas: "Aulas de Matemática - Cálculo Diferencial",
        data: new Date("2024-12-03").toISOString(),
        timestamp: new Date().toISOString(),
      }),
      userId: user1.id,
    },
    {
      turma: "Turma C",
      quantidadeAulas: 5,
      descricaoAulas: "Aulas de Química - Química Orgânica",
      data: new Date("2024-12-04"),
      qrCodeData: JSON.stringify({
        turma: "Turma C",
        quantidadeAulas: 5,
        descricaoAulas: "Aulas de Química - Química Orgânica",
        data: new Date("2024-12-04").toISOString(),
        timestamp: new Date().toISOString(),
      }),
      userId: user1.id,
    },
    {
      turma: "Turma B",
      quantidadeAulas: 4,
      descricaoAulas: "Aulas de Física - Termodinâmica",
      data: new Date("2024-12-05"),
      qrCodeData: JSON.stringify({
        turma: "Turma B",
        quantidadeAulas: 4,
        descricaoAulas: "Aulas de Física - Termodinâmica",
        data: new Date("2024-12-05").toISOString(),
        timestamp: new Date().toISOString(),
      }),
      userId: user1.id,
    },
    {
      turma: "Turma D",
      quantidadeAulas: 3,
      descricaoAulas: "Aulas de Biologia - Genética",
      data: new Date("2024-12-01"),
      qrCodeData: JSON.stringify({
        turma: "Turma D",
        quantidadeAulas: 3,
        descricaoAulas: "Aulas de Biologia - Genética",
        data: new Date("2024-12-01").toISOString(),
        timestamp: new Date().toISOString(),
      }),
      userId: user2.id,
    },
    {
      turma: "Turma A",
      quantidadeAulas: 2,
      descricaoAulas: "Aulas de História - História do Brasil",
      data: new Date("2024-12-02"),
      qrCodeData: JSON.stringify({
        turma: "Turma A",
        quantidadeAulas: 2,
        descricaoAulas: "Aulas de História - História do Brasil",
        data: new Date("2024-12-02").toISOString(),
        timestamp: new Date().toISOString(),
      }),
      userId: user2.id,
    },
  ];

  // Criar QR codes
  await prisma.qRCode.createMany({
    data: qrCodesData,
  });

  console.log(`✅ ${qrCodesData.length} QR codes criados`);

  // Estatísticas finais
  const totalUsers = await prisma.user.count();
  const totalQRCodes = await prisma.qRCode.count();

  console.log("\n📊 Estatísticas:");
  console.log(`   - Total de usuários: ${totalUsers}`);
  console.log(`   - Total de QR codes: ${totalQRCodes}`);

  console.log("\n🔑 Credenciais de teste:");
  console.log("   Email: professor@example.com");
  console.log("   Senha: 123456");
  console.log("\n   Email: professora@example.com");
  console.log("   Senha: 123456");
  console.log("\n✨ Seed concluído com sucesso!");
}

main()
  .catch((e) => {
    console.error("❌ Erro ao executar seed:", e);
    console.error("\n💡 Solução: Use a rota de API em vez disso:");
    console.error("   1. Inicie o servidor: pnpm dev");
    console.error("   2. Execute: curl -X POST http://localhost:3000/api/seed");
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
