import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "muse_admin_session";

function secret(): string {
  return process.env.ADMIN_PASSWORD?.trim() || "muse-admin-demo";
}

export function isDemoAdminAuth(): boolean {
  return !process.env.ADMIN_PASSWORD?.trim();
}

function tokenFor(password: string): string {
  return createHmac("sha256", "muse-social-admin")
    .update(password)
    .digest("hex");
}

export function verifyAdminPassword(password: string): boolean {
  const expected = Buffer.from(tokenFor(secret()));
  const actual = Buffer.from(tokenFor(password));
  if (expected.length !== actual.length) return false;
  return timingSafeEqual(expected, actual);
}

export async function setAdminSession(): Promise<void> {
  const jar = await cookies();
  jar.set(COOKIE, tokenFor(secret()), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearAdminSession(): Promise<void> {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const jar = await cookies();
  const value = jar.get(COOKIE)?.value;
  if (!value) return false;
  const expected = Buffer.from(tokenFor(secret()));
  const actual = Buffer.from(value);
  if (expected.length !== actual.length) return false;
  return timingSafeEqual(expected, actual);
}

export async function requireAdmin(): Promise<Response | null> {
  if (await isAdminAuthenticated()) return null;
  return Response.json({ error: "Unauthorized" }, { status: 401 });
}