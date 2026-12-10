import { connection } from "next/server";

/** Liveness: proses masih hidup. Sengaja tidak mengecek database agar gangguan DB tidak memicu restart. */
export async function GET() {
  await connection();
  return Response.json(
    { status: "UP" },
    { headers: { "Cache-Control": "no-store" } },
  );
}
