import { FastifyInstance } from "fastify";
import prisma from "../lib/prisma";

interface RegisterAttendanceBody {
  matricula: string;
}

export async function attendanceRoutes(fastify: FastifyInstance) {
  // Get QR Code details (public route - for students)
  fastify.get<{ Params: { id: string } }>(
    "/api/attendance/qrcode/:id",
    async (request, reply) => {
      try {
        const { id } = request.params;

        const qrCode = await prisma.qRCode.findUnique({
          where: { id },
          include: {
            user: {
              select: {
                name: true,
              },
            },
            attendances: {
              include: {
                student: {
                  select: {
                    name: true,
                    matricula: true,
                  },
                },
              },
            },
          },
        });

        if (!qrCode) {
          return reply.status(404).send({
            error: "QR Code não encontrado",
          });
        }

        // Check if QR code is expired (if expiresAt is set)
        if (qrCode.expiresAt && new Date() > qrCode.expiresAt) {
          return reply.status(410).send({
            error: "Este QR Code expirou",
          });
        }

        return {
          success: true,
          qrCode: {
            id: qrCode.id,
            turma: qrCode.turma,
            descricaoAulas: qrCode.descricaoAulas,
            data: qrCode.data,
            professor: qrCode.user.name,
            totalPresencas: qrCode.attendances.length,
          },
        };
      } catch (error) {
        fastify.log.error(error);
        return reply.status(500).send({
          error: "Erro ao buscar QR Code",
        });
      }
    }
  );

  // Register attendance (public route - for students)
  fastify.post<{ Params: { id: string }; Body: RegisterAttendanceBody }>(
    "/api/attendance/qrcode/:id/register",
    async (request, reply) => {
      try {
        const { id } = request.params;
        const { matricula } = request.body;

        if (!matricula) {
          return reply.status(400).send({
            error: "Matrícula é obrigatória",
          });
        }

        // Validate matricula format (starts with 202210340100)
        if (!/^202210340100\d{2}$/.test(matricula)) {
          return reply.status(400).send({
            error: "Matrícula inválida. Formato esperado: 202210340100XX",
          });
        }

        // Check if QR code exists
        const qrCode = await prisma.qRCode.findUnique({
          where: { id },
        });

        if (!qrCode) {
          return reply.status(404).send({
            error: "QR Code não encontrado",
          });
        }

        // Check if QR code is expired
        if (qrCode.expiresAt && new Date() > qrCode.expiresAt) {
          return reply.status(410).send({
            error: "Este QR Code expirou",
          });
        }

        // Find or create student
        let student = await prisma.student.findUnique({
          where: { matricula },
        });

        if (!student) {
          // Auto-create student if doesn't exist
          student = await prisma.student.create({
            data: {
              matricula,
              name: `Aluno ${matricula.slice(-2)}`,
              turma: qrCode.turma,
            },
          });
        }

        // Check if student is from the correct turma
        if (student.turma !== qrCode.turma) {
          return reply.status(403).send({
            error: `Esta presença é para a ${qrCode.turma}, mas você está cadastrado na ${student.turma}`,
          });
        }

        // Check if attendance already exists
        const existingAttendance = await prisma.attendance.findUnique({
          where: {
            studentId_qrCodeId: {
              studentId: student.id,
              qrCodeId: qrCode.id,
            },
          },
        });

        if (existingAttendance) {
          return reply.status(409).send({
            error: "Presença já registrada para este aluno nesta aula",
            attendance: {
              registeredAt: existingAttendance.registeredAt,
            },
          });
        }

        // Create attendance
        const attendance = await prisma.attendance.create({
          data: {
            studentId: student.id,
            qrCodeId: qrCode.id,
          },
          include: {
            student: {
              select: {
                name: true,
                matricula: true,
              },
            },
          },
        });

        return {
          success: true,
          message: "Presença registrada com sucesso!",
          attendance: {
            id: attendance.id,
            registeredAt: attendance.registeredAt,
            student: attendance.student,
          },
        };
      } catch (error) {
        fastify.log.error(error);
        return reply.status(500).send({
          error: "Erro ao registrar presença",
          details: error instanceof Error ? error.message : String(error),
        });
      }
    }
  );

  // Get attendance list for a QR code (protected route - for teachers)
  fastify.get<{ Params: { id: string } }>(
    "/api/attendance/qrcode/:id/list",
    {
      preHandler: [fastify.authenticate as any],
    },
    async (request, reply) => {
      try {
        const { id } = request.params;
        const userId = (request.user as { id: string }).id;

        // Check if QR code belongs to the user
        const qrCode = await prisma.qRCode.findFirst({
          where: {
            id,
            userId,
          },
          include: {
            attendances: {
              include: {
                student: true,
              },
              orderBy: {
                registeredAt: "asc",
              },
            },
          },
        });

        if (!qrCode) {
          return reply.status(404).send({
            error: "QR Code não encontrado",
          });
        }

        return {
          success: true,
          qrCode: {
            id: qrCode.id,
            turma: qrCode.turma,
            descricaoAulas: qrCode.descricaoAulas,
            data: qrCode.data,
            totalPresencas: qrCode.attendances.length,
          },
          attendances: qrCode.attendances.map((att) => ({
            id: att.id,
            registeredAt: att.registeredAt,
            student: {
              id: att.student.id,
              matricula: att.student.matricula,
              name: att.student.name,
              turma: att.student.turma,
            },
          })),
        };
      } catch (error) {
        fastify.log.error(error);
        return reply.status(500).send({
          error: "Erro ao buscar lista de presença",
        });
      }
    }
  );
}

