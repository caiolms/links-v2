import bcrypt from "bcryptjs";
import { createSession } from "@/lib/session";

export async function POST(req) {
  const { email, password } = await req.json().catch(() => ({}));

  const okEmail =
    (email || "").trim().toLowerCase() ===
    (process.env.ADMIN_EMAIL || "").trim().toLowerCase();

  const hashB64 = process.env.ADMIN_PASSWORD_HASH_B64 || "";
  const hash = hashB64 ? Buffer.from(hashB64, "base64").toString("utf8") : "";
  const okPass = okEmail && hash ? bcrypt.compareSync(password || "", hash) : false;

  if (!okEmail || !okPass) {
    return Response.json({ error: "E-mail ou senha incorretos." }, { status: 401 });
  }

  await createSession(email.trim().toLowerCase());
  return Response.json({ ok: true });
}
