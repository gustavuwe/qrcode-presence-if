import Fastify from "fastify";
import cors from "@fastify/cors";
import jwt from "@fastify/jwt";
import { authRoutes } from "./routes/auth";
import { qrcodeRoutes } from "./routes/qrcode";
import { seedRoutes } from "./routes/seed";
import { attendanceRoutes } from "./routes/attendance";

const fastify = Fastify({
  logger: true,
});

// Register CORS
fastify.register(cors, {
  origin: true,
  credentials: true,
});

// Register JWT
fastify.register(jwt, {
  secret: process.env.JWT_SECRET || "your-secret-key-change-in-production",
});

// Authentication decorator
fastify.decorate("authenticate", async function (request: any, reply: any) {
  try {
    await request.jwtVerify();
  } catch (err: any) {
    reply.status(401).send({ error: "Não autorizado" });
  }
});

// Register routes
fastify.register(authRoutes);
fastify.register(qrcodeRoutes);
fastify.register(seedRoutes);
fastify.register(attendanceRoutes);

// Declare a route
fastify.get("/", async (request, reply) => {
  return { hello: "world", message: "QR Code Presence API" };
});

// Run the server!
const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: "0.0.0.0" });
    console.log("🚀 Server listening on http://localhost:3000");
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
