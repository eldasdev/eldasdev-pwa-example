import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Ensure we have a database URL, fallback to NEON if not available
const databaseUrl = process.env.DATABASE_URL || "postgresql://neondb_owner:npg_SCQYM3EFoG5K@ep-round-pond-ahxol3ti-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require";

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  datasourceUrl: databaseUrl,
});

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;