"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  CATEGORIES,
  parseId,
  parseItemForm,
  type Category,
  type FieldErrors,
} from "@/lib/item-schema";

export type ActionState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: FieldErrors;
  /** Berubah di setiap submit supaya klien tahu ada hasil baru, walau pesannya sama. */
  at: number;
};

// shortcut: daftar dibatasi 100 baris tanpa paginasi, ganti ke cursor pagination bila inventaris > 100 barang.
const LIST_LIMIT = 100;

const fail = (message: string, fieldErrors?: FieldErrors): ActionState => ({
  status: "error",
  message,
  fieldErrors,
  at: Date.now(),
});

const ok = (message: string): ActionState => ({
  status: "success",
  message,
  at: Date.now(),
});

function isNotFound(error: unknown) {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2025"
  );
}

// 1. READ + SEARCH: daftar barang, terbaru dulu, difilter kata kunci (contains) dan kategori.
export async function getItems(query = "", category = "") {
  await requireSession();
  const q = query.trim().slice(0, 80);
  const where: Prisma.ItemWhereInput = {};

  if (q) {
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { location: { contains: q, mode: "insensitive" } },
    ];
  }
  if ((CATEGORIES as readonly string[]).includes(category)) {
    where.category = category as Category;
  }

  return prisma.item.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: LIST_LIMIT,
  });
}

// Ringkasan angka untuk kepala halaman.
export async function getSummary() {
  await requireSession();
  const all = await prisma.item.aggregate({
    _count: { _all: true },
    _sum: { quantity: true },
  });
  const available = await prisma.item.count({ where: { isAvailable: true } });
  return {
    kinds: all._count._all,
    units: all._sum.quantity ?? 0,
    available,
  };
}

// 2. CREATE
export async function createItem(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireSession();
  const parsed = parseItemForm(formData);
  if (!parsed.ok) return fail("Periksa lagi isian yang ditandai", parsed.errors);

  try {
    const item = await prisma.item.create({ data: parsed.data });
    revalidatePath("/");
    return ok(`${item.name} tercatat di rak`);
  } catch (error) {
    console.error("createItem gagal", error);
    return fail("Barang belum tersimpan. Cek koneksi database lalu coba lagi");
  }
}

// 3. UPDATE
export async function updateItem(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireSession();
  const id = parseId(formData);
  if (!id) return fail("Barang yang mau diubah tidak dikenali");

  const parsed = parseItemForm(formData);
  if (!parsed.ok) return fail("Periksa lagi isian yang ditandai", parsed.errors);

  try {
    const item = await prisma.item.update({ where: { id }, data: parsed.data });
    revalidatePath("/");
    return ok(`Perubahan ${item.name} tersimpan`);
  } catch (error) {
    if (isNotFound(error)) return fail("Barang ini sudah dihapus orang lain");
    console.error("updateItem gagal", error);
    return fail("Perubahan belum tersimpan. Coba lagi sebentar lagi");
  }
}

// 4. DELETE
export async function deleteItem(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireSession();
  const id = parseId(formData);
  if (!id) return fail("Barang yang mau dihapus tidak dikenali");

  try {
    const item = await prisma.item.delete({ where: { id } });
    revalidatePath("/");
    return ok(`${item.name} dihapus dari inventaris`);
  } catch (error) {
    if (isNotFound(error)) {
      revalidatePath("/");
      return ok("Barang ini memang sudah tidak ada");
    }
    console.error("deleteItem gagal", error);
    return fail("Barang belum terhapus. Coba lagi sebentar lagi");
  }
}
