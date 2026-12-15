import { createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "admin-session";

/** Admin credentials come only from the environment. No built-in defaults. */
export function adminCredentials(): { username: string; password: string } | null {
  const username = process.env.ADMIN_USERNAME?.trim();
  const password = process.env.ADMIN_PASSWORD;
  if (!username || !password) return null;
  return { username, password };
}

/** Session token derived from the credentials, so it cannot be guessed from the source code
 *  and stops working as soon as the password is changed. */
export function sessionToken(): string | null {
  const creds = adminCredentials();
  if (!creds) return null;
  return createHmac("sha256", creds.password).update(`lemini-admin:${creds.username}`).digest("hex");
}

export function safeEqual(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function isValidSession(cookieValue: string | undefined): boolean {
  const expected = sessionToken();
  return !!expected && !!cookieValue && safeEqual(cookieValue, expected);
}
