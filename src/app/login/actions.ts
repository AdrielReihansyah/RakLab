"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import {
  clearSessionCookie,
  setSessionCookie,
  verifyPassword,
} from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export type LoginState = {
  status: "idle" | "error";
  message: string;
  fieldErrors?: {
    username?: string;
    password?: string;
  };
};

const loginSchema = z.object({
  username: z.string().trim().min(1, "Username wajib diisi"),
  password: z.string().min(1, "Kata sandi wajib diisi"),
});

export async function loginAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    username: String(formData.get("username") ?? ""),
    password: String(formData.get("password") ?? ""),
  });

  if (!parsed.success) {
    const fieldErrors: LoginState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const k = issue.path[0] as "username" | "password";
      fieldErrors[k] ??= issue.message;
    }
    return {
      status: "error",
      message: "Periksa kembali username dan kata sandi",
      fieldErrors,
    };
  }

  const { username, password } = parsed.data;
  const user = await prisma.user.findUnique({ where: { username } });

  if (!user || !verifyPassword(password, user.passwordHash)) {
    return {
      status: "error",
      message: "Username atau kata sandi tidak sesuai",
    };
  }

  await setSessionCookie({
    sub: user.id,
    username: user.username,
    name: user.name,
    role: user.role,
  });

  redirect("/");
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/login");
}
