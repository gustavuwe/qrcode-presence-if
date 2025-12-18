import { FastifyInstance } from "fastify";
import QRCode from "qrcode";
import prisma from "../lib/prisma";

interface GenerateQRCodeBody {
  turma: string;
  quantidadeAulas: number;
  descricaoAulas: string;
  data: string;
}

export async function qrcodeRoutes(fastify: FastifyInstance) {
  // Generate QR Code
  fastify.post<{ Body: GenerateQRCodeBody }>(
    "/api/qrcode/generate",
    {
      preHandler: [fastify.authenticate as any],
    },
    async (request, reply) => {
      try {
        const userId = (request.user as { id: string }).id;
        const { turma, quantidadeAulas, descricaoAulas, data } = request.body;

        // Validate required fields
        if (!turma || !quantidadeAulas || !descricaoAulas || !data) {
          return reply.status(400).send({
            error: "Todos os campos são obrigatórios",
          });
        }

        // Save to database first to get the ID
        const qrCode = await prisma.qRCode.create({
          data: {
            turma,
            quantidadeAulas,
            descricaoAulas,
            data: new Date(data),
            qrCodeData: "", // Temporary, will update
            userId,
            expiresAt: new Date(new Date(data).getTime() + 24 * 60 * 60 * 1000), // Expires 24h after class date
          },
        });

        // Create QR code URL pointing to attendance page
        const attendanceUrl = `${process.env.FRONTEND_URL || "http://localhost:5173"}/presenca/${qrCode.id}`;
        const qrCodeData = attendanceUrl;

        // Update QR code with the URL
        await prisma.qRCode.update({
          where: { id: qrCode.id },
          data: { qrCodeData },
        });

        // Generate QR code as data URL
        const qrCodeDataURL = await QRCode.toDataURL(qrCodeData, {
          errorCorrectionLevel: "H",
          type: "image/png",
          margin: 1,
          width: 512,
        });

        return {
          success: true,
          qrCodeData: qrCodeData,
          qrCodeImage: qrCodeDataURL,
          qrCodeId: qrCode.id,
        };
      } catch (error) {
        fastify.log.error(error);
        return reply.status(500).send({
          error: "Erro ao gerar QR code",
        });
      }
    }
  );

  // Get all QR Codes for analytics
  fastify.get(
    "/api/qrcode/analytics",
    {
      preHandler: [fastify.authenticate as any],
    },
    async (request, reply) => {
      try {
        const userId = (request.user as { id: string }).id;

        const qrCodes = await prisma.qRCode.findMany({
          where: { userId },
          orderBy: { createdAt: "desc" },
        });

        // Calculate statistics
        const totalQRCodes = qrCodes.length;
        const totalAulas = qrCodes.reduce(
          (sum: number, qr) => sum + qr.quantidadeAulas,
          0
        );

        // Group by turma
        const turmasCount: Record<string, number> = {};
        qrCodes.forEach((qr: { turma: string }) => {
          turmasCount[qr.turma] = (turmasCount[qr.turma] || 0) + 1;
        });

        // Group by date
        const dateCount: Record<string, number> = {};
        qrCodes.forEach((qr: { data: Date }) => {
          const date = qr.data.toISOString().split("T")[0];
          dateCount[date] = (dateCount[date] || 0) + 1;
        });

        return {
          success: true,
          stats: {
            totalQRCodes,
            totalAulas,
            turmasCount,
            dateCount,
            recentQRCodes: qrCodes.slice(0, 10),
          },
        };
      } catch (error) {
        fastify.log.error(error);
        return reply.status(500).send({
          error: "Erro ao buscar estatísticas",
        });
      }
    }
  );
}
