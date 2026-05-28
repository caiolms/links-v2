import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE = "caio_session";
const secret = () => new TextEncoder().encode(process.env.SESSION_SECRET || "dev-insecure-secret");

export async function createSession(email) {
  const token = await new SignJWT({ email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret());
  cookies().set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function getSession() {
  const token = cookies().get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return payload;
  } catch {
    return null;
  }
}

export function destroySession() {
  cookies().set(COOKIE, "", { path: "/", maxAge: 0 });
}
