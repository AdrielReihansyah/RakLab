import { Prisma } from "@prisma/client";
import { beforeEach, describe, expect, it, vi } from "vitest";

const db = vi.hoisted(() => ({
  item: {
    findMany: vi.fn(),
    aggregate: vi.fn(),
    count: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
}));
vi.mock("@/lib/prisma", () => ({ prisma: db }));
vi.mock("@/lib/auth", () => ({
  requireSession: vi.fn(async () => ({
    sub: 1,
    username: "admin1",
    name: "Pengurus Lab",
    role: "STAFF",
    exp: 9999999999,
  })),
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

import { revalidatePath } from "next/cache";
import {
  createItem,
  deleteItem,
  getItems,
  getSummary,
  updateItem,
  type ActionState,
} from "./actions";

const idle: ActionState = { status: "idle", message: "", at: 0 };

function form(values: Record<string, string>) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(values)) fd.set(k, v);
  return fd;
}

const valid = {
  name: "Multimeter Sanwa CD800a",
  category: "Elektronika",
  quantity: "6",
  location: "Lemari E1",
  isAvailable: "on",
  purchasedAt: "2024-02-03",
};

const notFound = new Prisma.PrismaClientKnownRequestError("not found", {
  code: "P2025",
  clientVersion: "test",
});

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("getItems", () => {
  it("tanpa kata kunci mengambil semua, terbaru dulu, dibatasi", async () => {
    db.item.findMany.mockResolvedValue([]);
    await getItems();
    expect(db.item.findMany).toHaveBeenCalledWith({
      where: {},
      orderBy: { createdAt: "desc" },
      take: 100,
    });
  });

  it("kata kunci dicari dengan contains di nama dan lokasi, kategori valid ikut difilter", async () => {
    db.item.findMany.mockResolvedValue([]);
    await getItems("  router ", "Jaringan");
    const { where } = db.item.findMany.mock.calls[0][0];
    expect(where.OR).toEqual([
      { name: { contains: "router", mode: "insensitive" } },
      { location: { contains: "router", mode: "insensitive" } },
    ]);
    expect(where.category).toBe("Jaringan");
  });

  it("kategori asing diabaikan", async () => {
    db.item.findMany.mockResolvedValue([]);
    await getItems("", "Dapur");
    expect(db.item.findMany.mock.calls[0][0].where).toEqual({});
  });
});

describe("getSummary", () => {
  it("menjumlah jenis, unit, dan barang tersedia", async () => {
    db.item.aggregate.mockResolvedValue({ _count: { _all: 3 }, _sum: { quantity: 11 } });
    db.item.count.mockResolvedValue(2);
    expect(await getSummary()).toEqual({ kinds: 3, units: 11, available: 2 });
  });

  it("tabel kosong menghasilkan nol unit", async () => {
    db.item.aggregate.mockResolvedValue({ _count: { _all: 0 }, _sum: { quantity: null } });
    db.item.count.mockResolvedValue(0);
    expect((await getSummary()).units).toBe(0);
  });
});

describe("createItem", () => {
  it("menyimpan dan me-revalidate halaman", async () => {
    db.item.create.mockResolvedValue({ id: 1, name: valid.name });
    const r = await createItem(idle, form(valid));
    expect(r.status).toBe("success");
    expect(db.item.create).toHaveBeenCalledOnce();
    expect(revalidatePath).toHaveBeenCalledWith("/");
  });

  it("isian kosong tidak menyentuh database", async () => {
    const r = await createItem(idle, form({ name: "" }));
    expect(r.status).toBe("error");
    expect(r.fieldErrors?.name).toBeTruthy();
    expect(db.item.create).not.toHaveBeenCalled();
  });

  it("galat database dilaporkan tanpa detail internal", async () => {
    db.item.create.mockRejectedValue(new Error("connection refused 10.0.0.3"));
    const r = await createItem(idle, form(valid));
    expect(r.status).toBe("error");
    expect(r.message).not.toMatch(/10\.0\.0\.3/);
  });
});

describe("updateItem", () => {
  it("memperbarui berdasarkan id", async () => {
    db.item.update.mockResolvedValue({ id: 5, name: valid.name });
    const r = await updateItem(idle, form({ ...valid, id: "5" }));
    expect(r.status).toBe("success");
    expect(db.item.update.mock.calls[0][0].where).toEqual({ id: 5 });
  });

  it("id tidak valid ditolak", async () => {
    const r = await updateItem(idle, form({ ...valid, id: "abc" }));
    expect(r.status).toBe("error");
    expect(db.item.update).not.toHaveBeenCalled();
  });

  it("isian tidak valid ditolak", async () => {
    const r = await updateItem(idle, form({ ...valid, id: "5", quantity: "-2" }));
    expect(r.fieldErrors?.quantity).toBeTruthy();
  });

  it("barang yang sudah dihapus memberi pesan jelas", async () => {
    db.item.update.mockRejectedValue(notFound);
    const r = await updateItem(idle, form({ ...valid, id: "5" }));
    expect(r.message).toMatch(/sudah dihapus/);
  });

  it("galat lain dilaporkan umum", async () => {
    db.item.update.mockRejectedValue(new Error("boom"));
    const r = await updateItem(idle, form({ ...valid, id: "5" }));
    expect(r.status).toBe("error");
  });
});

describe("deleteItem", () => {
  it("menghapus berdasarkan id", async () => {
    db.item.delete.mockResolvedValue({ id: 9, name: "Obeng set" });
    const r = await deleteItem(idle, form({ id: "9" }));
    expect(r.status).toBe("success");
    expect(db.item.delete).toHaveBeenCalledWith({ where: { id: 9 } });
  });

  it("id tidak valid ditolak", async () => {
    const r = await deleteItem(idle, form({}));
    expect(r.status).toBe("error");
  });

  it("barang yang sudah tidak ada dianggap selesai", async () => {
    db.item.delete.mockRejectedValue(notFound);
    const r = await deleteItem(idle, form({ id: "9" }));
    expect(r.status).toBe("success");
  });

  it("galat lain dilaporkan", async () => {
    db.item.delete.mockRejectedValue(new Error("boom"));
    const r = await deleteItem(idle, form({ id: "9" }));
    expect(r.status).toBe("error");
  });
});
