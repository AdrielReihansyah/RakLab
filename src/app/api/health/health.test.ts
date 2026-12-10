import { beforeEach, describe, expect, it, vi } from "vitest";

const db = vi.hoisted(() => ({ $queryRaw: vi.fn() }));
vi.mock("@/lib/prisma", () => ({ prisma: db }));
vi.mock("next/server", () => ({ connection: vi.fn(async () => {}) }));

import { GET as live } from "./live/route";
import { GET as ready } from "./ready/route";

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("health", () => {
  it("liveness selalu UP tanpa menyentuh database", async () => {
    const res = await live();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: "UP" });
    expect(db.$queryRaw).not.toHaveBeenCalled();
  });

  it("readiness 200 saat database menjawab", async () => {
    db.$queryRaw.mockResolvedValue([{ "?column?": 1 }]);
    const res = await ready();
    expect(res.status).toBe(200);
    expect((await res.json()).checks).toEqual({ database: "UP" });
  });

  it("readiness 503 saat database mati, tanpa membocorkan detail", async () => {
    db.$queryRaw.mockRejectedValue(new Error("password authentication failed for user x"));
    const res = await ready();
    const body = await res.json();
    expect(res.status).toBe(503);
    expect(body.status).toBe("DOWN");
    expect(JSON.stringify(body)).not.toMatch(/password/);
  });
});
