import { describe, expect, it } from "vitest";
import { assetCode, parseId, parseItemForm } from "./item-schema";

function form(values: Record<string, string>) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(values)) fd.set(k, v);
  return fd;
}

const valid = {
  name: "  Router MikroTik hAP ac2 ",
  category: "Jaringan",
  quantity: "4",
  location: "Rak B2",
  isAvailable: "on",
  purchasedAt: "2025-08-14",
};

describe("parseItemForm", () => {
  it("menerima isian lengkap dan merapikan teks", () => {
    const r = parseItemForm(form(valid));
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.data).toEqual({
      name: "Router MikroTik hAP ac2",
      category: "Jaringan",
      quantity: 4,
      location: "Rak B2",
      isAvailable: true,
      purchasedAt: new Date("2025-08-14T00:00:00.000Z"),
    });
  });

  it("checkbox yang tidak dicentang berarti tidak tersedia", () => {
    const rest = { ...valid } as Record<string, string>;
    delete rest.isAvailable;
    const r = parseItemForm(form(rest));
    expect(r.ok && r.data.isAvailable).toBe(false);
  });

  it("menolak isian kosong dengan pesan per field", () => {
    const r = parseItemForm(form({ name: " ", quantity: "", location: "", purchasedAt: "" }));
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(Object.keys(r.errors).sort()).toEqual(
      ["location", "name", "purchasedAt", "quantity"].sort(),
    );
  });

  it("menolak jumlah negatif, pecahan, dan kategori asing", () => {
    for (const quantity of ["-1", "2.5", "abc", "10000"]) {
      const r = parseItemForm(form({ ...valid, quantity }));
      expect(r.ok, quantity).toBe(false);
    }
    const r = parseItemForm(form({ ...valid, category: "Dapur" }));
    expect(!r.ok && r.errors.category).toBeTruthy();
  });

  it("menolak tanggal pembelian di masa depan", () => {
    const r = parseItemForm(form({ ...valid, purchasedAt: "2999-01-01" }));
    expect(!r.ok && r.errors.purchasedAt).toMatch(/masa depan/);
  });
});

describe("parseId", () => {
  it("hanya menerima bilangan bulat positif", () => {
    expect(parseId(form({ id: "12" }))).toBe(12);
    for (const id of ["0", "-3", "1.5", "x", ""]) expect(parseId(form({ id }))).toBeNull();
    expect(parseId(new FormData())).toBeNull();
  });
});

describe("assetCode", () => {
  it("memformat nomor aset empat digit", () => {
    expect(assetCode(7)).toBe("RL-0007");
    expect(assetCode(12345)).toBe("RL-12345");
  });
});
