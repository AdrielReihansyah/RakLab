import type { Item } from "@prisma/client";

/** Bentuk data barang dari Prisma, dipetakan 1:1 untuk komponen UI. */
export type InventoryItem = Pick<
  Item,
  | "id"
  | "name"
  | "category"
  | "quantity"
  | "location"
  | "isAvailable"
  | "purchasedAt"
  | "createdAt"
  | "updatedAt"
>;

export type InventorySummary = {
  kinds: number;
  units: number;
  available: number;
};
