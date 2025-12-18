import { FastifyInstance } from "fastify";
import bcrypt from "bcryptjs";
import prisma from "../lib/prisma";

export async function seedRoutes(fastify: FastifyInstance) {
  // Rota para executar seed (apenas em desenvolvimento)
  fastify.post("/api/seed", async (request, reply) => {
    try {
      // Limpar dados existentes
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

      await prisma.qRCode.createMany({
        data: qrCodesData,
      });

      // Criar alunos de exemplo
      const students = [];
      for (let i = 1; i <= 30; i++) {
        const matriculaNumber = i.toString().padStart(2, "0");
        students.push({
          matricula: `202210340100${matriculaNumber}`,
          name: `Aluno ${matriculaNumber}`,
          turma: i <= 10 ? "Turma A" : i <= 20 ? "Turma B" : "Turma C",
        });
      }

      await prisma.student.createMany({
        data: students,
      });

      const totalUsers = await prisma.user.count();
      const totalQRCodes = await prisma.qRCode.count();
      const totalStudents = await prisma.student.count();

      return {
        success: true,
        message: "Seed executado com sucesso!",
        stats: {
          totalUsers,
          totalQRCodes,
          totalStudents,
        },
        credentials: {
          user1: {
            email: "professor@example.com",
            password: "123456",
          },
          user2: {
            email: "professora@example.com",
            password: "123456",
          },
        },
      };
    } catch (error) {
      fastify.log.error(error);
      return reply.status(500).send({
        error: "Erro ao executar seed",
        details: error instanceof Error ? error.message : String(error),
      });
    }
  });
}
