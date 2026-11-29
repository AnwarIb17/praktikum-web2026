"use server";

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { db } from "@/prisma/db";
import { SESSION_COOKIE, type SessionUser } from "@/lib/session";

export type AuthState = { error?: string };

export async function registerAction(
  prevState: AuthState | undefined,
  formData: FormData,
): Promise<AuthState> {
  const name = String(formData.get("name") ?? "").trim();
  const nim = String(formData.get("nim") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!name || !email || !password) {
    return { error: "Semua kolom wajib diisi!" };
  }
  if (password.length < 6) {
    return { error: "Password minimal 6 karakter!" };
  }

  const existingUser = await db.orm.User.where({ email }).first();
  if (existingUser) {
    return { error: "Email sudah terdaftar! Silakan gunakan email lain." };
  }

  await db.orm.User.create({
    name,
    nim: nim || null,
    email,
    password: await bcrypt.hash(password, 10),
  });

  redirect("/login");
}

export async function loginAction(
  prevState: AuthState | undefined,
  formData: FormData,
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email dan password wajib diisi!" };
  }

  const user = await db.orm.User.where({ email }).first();
  if (!user) {
    return { error: "Email tidak ditemukan dalam sistem!" };
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return { error: "Password yang Anda masukkan salah!" };
  }

  const sessionPayload: SessionUser = {
    id: user.id,
    name: user.name,
    nim: user.nim,
    email: user.email,
    role: user.role,
    loginAt: new Date().toISOString(),
  };

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, JSON.stringify(sessionPayload), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
    path: "/",
  });

  redirect("/dashboard");
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
  redirect("/login");
}
