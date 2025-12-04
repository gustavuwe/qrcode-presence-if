import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import "dotenv/config";

const connectionString =
  process.env.DATABASE_URL ||
  "postgresql://postgres:postgres@localhost:5432/qrcode_presence?schema=public";

const pool = new Pool({ connectionString });
const adapterFactory = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter: adapterFactory });

export default prisma;
