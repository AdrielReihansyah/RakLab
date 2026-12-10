import { randomBytes, scryptSync } from "node:crypto";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

const SAMPLE_ITEMS = [
  {
    name: "Router MikroTik RB750Gr3 (hEX)",
    category: "Jaringan",
    quantity: 8,
    location: "Rak Jaringan B2",
    isAvailable: true,
    purchasedAt: new Date("2025-02-12T00:00:00.000Z"),
  },
  {
    name: "Switch Manageable Cisco Catalyst 2960",
    category: "Jaringan",
    quantity: 4,
    location: "Rak Jaringan B1",
    isAvailable: true,
    purchasedAt: new Date("2024-09-18T00:00:00.000Z"),
  },
  {
    name: "PC Workstation Lab A-12 (Ryzen 7 / 32GB)",
    category: "Komputer",
    quantity: 24,
    location: "Lab Informatika A",
    isAvailable: true,
    purchasedAt: new Date("2025-01-20T00:00:00.000Z"),
  },
  {
    name: "Multimeter Digital Sanwa CD800a",
    category: "Elektronika",
    quantity: 6,
    location: "Lemari Instrumen E1",
    isAvailable: false,
    purchasedAt: new Date("2024-05-07T00:00:00.000Z"),
  },
  {
    name: "Tang Crimping RJ45 & LAN Tester Fluke",
    category: "Perkakas",
    quantity: 10,
    location: "Laci Perkakas P3",
    isAvailable: true,
    purchasedAt: new Date("2025-08-04T00:00:00.000Z"),
  },
  {
    name: "Proyektor Epson EB-X500",
    category: "Umum",
    quantity: 2,
    location: "Ruang Asisten Lab",
    isAvailable: false,
    purchasedAt: new Date("2023-11-15T00:00:00.000Z"),
  },
];

async function main() {
  const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? "adminraklabmantap123";
  await prisma.user.upsert({
    where: { username: "admin1" },
    update: {
      name: "Pengurus Lab (admin1)",
      passwordHash: hashPassword(adminPassword),
      role: "STAFF",
    },
    create: {
      username: "admin1",
      name: "Pengurus Lab (admin1)",
      passwordHash: hashPassword(adminPassword),
      role: "STAFF",
    },
  });
  console.log("Akun staf admin1 siap digunakan.");

  const existing = await prisma.item.count();
  if (existing > 0) {
    console.log(`Database sudah berisi ${existing} barang, seed barang dilewati.`);
    return;
  }
  await prisma.item.createMany({ data: SAMPLE_ITEMS });
  console.log(`Berhasil menambahkan ${SAMPLE_ITEMS.length} barang contoh.`);
}

main()
  .catch((err) => {
    console.error("Seed gagal:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
