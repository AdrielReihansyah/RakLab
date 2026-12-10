import { PrismaClient } from "@prisma/client";

// Singleton: hot reload di `npm run dev` tidak membuka koneksi baru setiap kali file disimpan.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
