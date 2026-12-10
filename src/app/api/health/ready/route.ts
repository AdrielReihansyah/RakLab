import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

const SERVICE = "raklab";
const TIMEOUT_MS = 4500;

function withTimeout<T>(promise: Promise<T>, ms: number) {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("timeout")), ms),
    ),
  ]);
}

/** Readiness: instance siap menerima traffic bila database utama (dependency kritis) menjawab. */
export async function GET() {
  await connection();
  let database: "UP" | "DOWN" = "UP";
  try {
    await withTimeout(prisma.$queryRaw`SELECT 1`, TIMEOUT_MS);
  } catch (error) {
    database = "DOWN";
    console.error("readiness: database tidak menjawab", (error as Error).message);
  }

  const status = database === "UP" ? "UP" : "DOWN";
  return Response.json(
    {
      status,
      service: SERVICE,
      timestamp: new Date().toISOString(),
      checks: { database },
    },
    {
      status: status === "UP" ? 200 : 503,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
