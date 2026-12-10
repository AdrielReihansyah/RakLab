import { z } from "zod";

export const CATEGORIES = [
  "Komputer",
  "Jaringan",
  "Elektronika",
  "Perkakas",
  "Umum",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const LOCATIONS = [
  "Lab Informatika A",
  "Lab Informatika B",
  "Rak Jaringan B1",
  "Rak Jaringan B2",
  "Lemari Instrumen E1",
  "Laci Perkakas P3",
  "Ruang Asisten Lab",
  "Gudang Peralatan",
] as const;

const today = () => new Date().toISOString().slice(0, 10);

export const itemSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama barang minimal 2 huruf")
    .max(80, "Nama barang maksimal 80 huruf"),
  category: z.enum(CATEGORIES, { message: "Pilih salah satu kategori" }),
  quantity: z.coerce
    .number({ message: "Jumlah harus berupa angka" })
    .int("Jumlah harus bilangan bulat")
    .min(0, "Jumlah tidak boleh negatif")
    .max(9999, "Jumlah maksimal 9999 unit"),
  location: z
    .string()
    .trim()
    .min(2, "Lokasi minimal 2 huruf")
    .max(60, "Lokasi maksimal 60 huruf"),
  isAvailable: z.boolean(),
  purchasedAt: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Tanggal pembelian wajib diisi")
    .refine((v) => v <= today(), "Tanggal pembelian tidak boleh di masa depan")
    .transform((v) => new Date(`${v}T00:00:00.000Z`)),
});

export type ItemInput = z.output<typeof itemSchema>;
export type FieldErrors = Partial<Record<keyof ItemInput, string>>;

/** Ambil field dari FormData lalu validasi. Checkbox yang tidak dicentang tidak terkirim, jadi dianggap false. */
export function parseItemForm(
  formData: FormData,
): { ok: true; data: ItemInput } | { ok: false; errors: FieldErrors } {
  const result = itemSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    category: String(formData.get("category") ?? "Umum"),
    quantity: String(formData.get("quantity") ?? "").trim() || undefined,
    location: String(formData.get("location") ?? ""),
    isAvailable: formData.get("isAvailable") === "on",
    purchasedAt: String(formData.get("purchasedAt") ?? ""),
  });

  if (result.success) return { ok: true, data: result.data };

  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof ItemInput;
    errors[key] ??= issue.message;
  }
  return { ok: false, errors };
}

/** Parse id dari FormData. Mengembalikan null bila bukan bilangan bulat positif. */
export function parseId(formData: FormData): number | null {
  const id = Number(formData.get("id"));
  return Number.isInteger(id) && id > 0 ? id : null;
}

/** Kode aset yang tercetak di label: RL-0007. */
export function assetCode(id: number): string {
  return `RL-${String(id).padStart(4, "0")}`;
}
