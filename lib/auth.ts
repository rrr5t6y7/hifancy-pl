import { cookies } from "next/headers";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export const ADMIN_COOKIE = "hifancy_admin";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export function getRuntimeEnv(name: string): string | undefined {
  try {
    const value = (getCloudflareContext().env as Record<string, unknown> | undefined)?.[name];
    if (typeof value === "string" && value.length > 0) return value;
  } catch {
    // Outside a request/Cloudflare context (e.g. build time).
  }
  const processValue = process.env[name];
  return processValue && processValue.length > 0 ? processValue : undefined;
}

function isProductionBuild(): boolean {
  return process.env.NODE_ENV === "production";
}

export function getAdminPassword(): string | null {
  const configured = getRuntimeEnv("ADMIN_PASSWORD");
  if (configured) return configured;
  if (!isProductionBuild()) return "admin123";
  return null;
}

function getSessionSecret(): string | null {
  return getRuntimeEnv("ADMIN_SESSION_SECRET") || getRuntimeEnv("ADMIN_PASSWORD") || (!isProductionBuild() ? "dev-admin-secret" : null);
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sign(value: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  return toBase64Url(new Uint8Array(signature));
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let index = 0; index < a.length; index += 1) {
    diff |= a.charCodeAt(index) ^ b.charCodeAt(index);
  }
  return diff === 0;
}

export async function createAdminSessionToken(): Promise<string> {
  const secret = getSessionSecret();
  if (!secret) throw new Error("Admin session secret is not configured.");
  const expires = Date.now() + SESSION_MAX_AGE_SECONDS * 1000;
  const signature = await sign(`admin:${expires}`, secret);
  return `${expires}.${signature}`;
}

export async function verifyAdminSessionToken(token: string | undefined | null): Promise<boolean> {
  if (!token) return false;
  const secret = getSessionSecret();
  if (!secret) return false;
  const separator = token.indexOf(".");
  if (separator <= 0) return false;
  const expiresRaw = token.slice(0, separator);
  const signature = token.slice(separator + 1);
  const expires = Number(expiresRaw);
  if (!Number.isFinite(expires) || expires <= Date.now()) return false;
  const expected = await sign(`admin:${expiresRaw}`, secret);
  return timingSafeEqual(signature, expected);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return verifyAdminSessionToken(store.get(ADMIN_COOKIE)?.value);
}

export const adminCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_MAX_AGE_SECONDS,
};
