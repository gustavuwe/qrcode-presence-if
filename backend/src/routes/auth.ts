import { FastifyInstance } from "fastify";
import bcrypt from "bcryptjs";
import prisma from "../lib/prisma";

interface SignUpBody {
  email: string;
  name: string;
  password: string;
}

interface SignInBody {
  email: string;
  password: string;
}

export async function authRoutes(fastify: FastifyInstance) {
  // Sign Up
  fastify.post<{ Body: SignUpBody }>(
    "/api/auth/signup",
    async (request, reply) => {
      try {
        const { email, name, password } = request.body;

        if (!email || !name || !password) {
          return reply.status(400).send({
            error: "Todos os campos são obrigatórios",
          });
        }

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
          where: { email },
        });

        if (existingUser) {
          return reply.status(400).send({
            error: "Email já cadastrado",
          });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await prisma.user.create({
          data: {
            email,
            name,
            password: hashedPassword,
          },
          select: {
            id: true,
            email: true,
            name: true,
            avatar: true,
            createdAt: true,
          },
        });

        // Generate JWT token
        const token = fastify.jwt.sign({
          id: user.id,
          email: user.email,
        });

        return {
          success: true,
          user,
          token,
        };
      } catch (error) {
        fastify.log.error(error);
        return reply.status(500).send({
          error: "Erro ao criar usuário",
          details: error instanceof Error ? error.message : String(error),
        });
      }
    }
  );

  // Sign In
  fastify.post<{ Body: SignInBody }>(
    "/api/auth/signin",
    async (request, reply) => {
      try {
        const { email, password } = request.body;

        if (!email || !password) {
          return reply.status(400).send({
            error: "Email e senha são obrigatórios",
          });
        }

        // Find user
        const user = await prisma.user.findUnique({
          where: { email },
        });

        if (!user) {
          return reply.status(401).send({
            error: "Email ou senha inválidos",
          });
        }

        // Verify password
        const isValidPassword = await bcrypt.compare(password, user.password);

        if (!isValidPassword) {
          return reply.status(401).send({
            error: "Email ou senha inválidos",
          });
        }

        // Generate JWT token
        const token = fastify.jwt.sign({
          id: user.id,
          email: user.email,
        });

        return {
          success: true,
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            avatar: user.avatar,
            createdAt: user.createdAt,
          },
          token,
        };
      } catch (error) {
        fastify.log.error(error);
        return reply.status(500).send({
          error: "Erro ao fazer login",
        });
      }
    }
  );

  // Get current user
  fastify.get(
    "/api/auth/me",
    {
      preHandler: [fastify.authenticate as any],
    },
    async (request, reply) => {
      try {
        const userId = (request.user as { id: string }).id;

        const user = await prisma.user.findUnique({
          where: { id: userId },
          select: {
            id: true,
            email: true,
            name: true,
            avatar: true,
            createdAt: true,
          },
        });

        if (!user) {
          return reply.status(404).send({
            error: "Usuário não encontrado",
          });
        }

        return {
          success: true,
          user,
        };
      } catch (error) {
        fastify.log.error(error);
        return reply.status(500).send({
          error: "Erro ao buscar usuário",
        });
      }
    }
  );
}
