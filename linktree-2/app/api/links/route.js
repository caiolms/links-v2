import { readConfig, writeConfig } from "@/lib/store";
import { getSession } from "@/lib/session";

export async function GET() {
  const cfg = await readConfig();
  return Response.json(cfg);
}

export async function POST(req) {
  const session = await getSession();
  if (!session) {
    return Response.json({ error: "Não autenticado." }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return Response.json({ error: "Dados inválidos." }, { status: 400 });
  }
  const saved = await writeConfig({
    name: String(body.name || ""),
    bio: String(body.bio || ""),
    avatar: String(body.avatar || ""),
    ig: String(body.ig || ""),
    yt: String(body.yt || ""),
    links: Array.isArray(body.links) ? body.links : [],
  });
  return Response.json({ ok: true, config: saved });
}
