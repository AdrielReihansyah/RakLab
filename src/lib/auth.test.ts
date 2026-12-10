import { describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({ cookies: vi.fn() }));

import {
  hashPassword,
  signSessionToken,
  verifyPassword,
  verifySessionToken,
} from "./auth";

describe("password hashing", () => {
  it("memverifikasi kata sandi yang benar dan menolak yang salah", () => {
    const hash = hashPassword("adminraklabmantap123");
    expect(verifyPassword("adminraklabmantap123", hash)).toBe(true);
    expect(verifyPassword("salah123", hash)).toBe(false);
    expect(verifyPassword("adminraklabmantap123", "rusak")).toBe(false);
  });
});

describe("session token", () => {
  it("menandatangani dan memverifikasi token yang masih berlaku", () => {
    const now = 1_700_000_000;
    const token = signSessionToken(
      { sub: 1, username: "admin1", name: "Admin", role: "STAFF" },
      now,
    );
    const payload = verifySessionToken(token, now + 60);
    expect(payload?.username).toBe("admin1");
    expect(payload?.sub).toBe(1);
  });

  it("menolak token yang kedaluwarsa atau diubah", () => {
    const now = 1_700_000_000;
    const token = signSessionToken(
      { sub: 1, username: "admin1", name: "Admin", role: "STAFF" },
      now,
    );
    expect(verifySessionToken(token, now + 60 * 60 * 24)).toBeNull();
    expect(verifySessionToken(`${token}tampered`, now + 10)).toBeNull();
    expect(verifySessionToken(undefined)).toBeNull();
  });
});
