"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ICONS, ICON_KEYS, SWATCHES, detect, isLight } from "@/lib/icons.jsx";

function iconMarkup(l) {
  if (l.img) return null;
  const color = isLight(l.bg) ? "#111" : "#fff";
  return `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[l.icon] || ICONS.link}</svg>`;
}

export default function Editor({ initial, email }) {
  const router = useRouter();
  const [cfg, setCfg] = useState(initial);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  const set = (k, v) => setCfg((c) => ({ ...c, [k]: v }));
  const setLink = (i, patch) =>
    setCfg((c) => {
      const links = c.links.slice();
      links[i] = { ...links[i], ...patch };
      return { ...c, links };
    });

  function onUrlChange(i, url) {
    const patch = { url };
    const link = cfg.links[i];
    if (!link.img) {
      const d = detect(url);
      if (d) {
        patch.icon = d.icon;
        patch.bg = d.bg;
      }
    }
    setLink(i, patch);
  }

  function addLink() {
    setCfg((c) => ({ ...c, links: [...c.links, { icon: "link", bg: "#1a1a1d", img: "", title: "Novo link", sub: "", url: "https://" }] }));
  }
  function removeLink(i) {
    setCfg((c) => ({ ...c, links: c.links.filter((_, j) => j !== i) }));
  }

  async function save() {
    setSaving(true);
    setStatus("");
    try {
      const res = await fetch("/api/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cfg),
      });
      if (res.ok) setStatus("Salvo com sucesso.");
      else setStatus("Erro ao salvar (sessão expirada?).");
    } catch {
      setStatus("Erro de conexão.");
    } finally {
      setSaving(false);
    }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
  }

  const initials = (cfg.name || "?").trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div>
      <div className="admin-head">
        <h1>Painel de edição</h1>
        <span className="badge-route">/admin</span>
      </div>
      <div className="admin-note">Logado como {email}. Cole a URL de um link e o ícone/cor são detectados automaticamente.</div>

      <div className="section-label">Perfil</div>
      <div className="avatar-edit">
        <span className="ae-prev">{cfg.avatar ? <img src={cfg.avatar} alt="" /> : initials || "?"}</span>
        <div style={{ flex: 1 }}>
          <label style={{ display: "block", fontSize: 12, color: "var(--muted)", marginBottom: 6 }}>URL da foto de perfil</label>
          <input value={cfg.avatar} onChange={(e) => set("avatar", e.target.value)} placeholder="https://... (vazio = iniciais)" />
        </div>
      </div>
      <div className="field-row"><label>Nome</label><input value={cfg.name} onChange={(e) => set("name", e.target.value)} placeholder="Seu nome" /></div>
      <div className="field-row"><label>Legenda / bio</label><textarea value={cfg.bio} onChange={(e) => set("bio", e.target.value)} placeholder="Uma frase curta sobre você" /></div>
      <div className="field-row"><label>Instagram (URL)</label><input value={cfg.ig} onChange={(e) => set("ig", e.target.value)} placeholder="https://instagram.com/..." /></div>
      <div className="field-row"><label>YouTube (URL)</label><input value={cfg.yt} onChange={(e) => set("yt", e.target.value)} placeholder="https://youtube.com/@..." /></div>

      <div className="section-label">Links</div>
      {cfg.links.map((l, i) => (
        <div className="link-card" key={i}>
          <div className="link-card-top">
            <span>Link {i + 1}</span>
            <button className="btn btn-danger" onClick={() => removeLink(i)}>Remover</button>
          </div>
          <div className="field-row">
            <label style={{ display: "block", fontSize: 12, color: "var(--muted)", marginBottom: 6 }}>URL do link</label>
            <input value={l.url} onChange={(e) => onUrlChange(i, e.target.value)} placeholder="https://..." />
          </div>
          <div className="preview-chip">
            <span className="pc-ico" style={{ background: l.bg || "#1a1a1d" }}>
              {l.img ? <img src={l.img} alt="" /> : <span dangerouslySetInnerHTML={{ __html: iconMarkup(l) }} />}
            </span>
          </div>
          <div className="icon-row">
            {ICON_KEYS.map((k) => (
              <div key={k} className={"icon-pick" + (k === l.icon && !l.img ? " sel" : "")} onClick={() => setLink(i, { icon: k, img: "" })}
                dangerouslySetInnerHTML={{ __html: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</svg>` }} />
            ))}
          </div>
          <div className="swatch-row">
            <span className="swatch-lbl">Fundo:</span>
            {SWATCHES.map((c) => (
              <div key={c} className={"swatch" + (c === (l.bg || "#1a1a1d") ? " sel" : "")} onClick={() => setLink(i, { bg: c })}
                style={{ background: c, borderColor: c === "#000000" ? "#333" : undefined }} />
            ))}
          </div>
          <div className="field-row"><input value={l.img} onChange={(e) => setLink(i, { img: e.target.value })} placeholder="URL de imagem/logo (opcional, substitui o ícone)" /></div>
          <div className="field-row"><input value={l.title} onChange={(e) => setLink(i, { title: e.target.value })} placeholder="Título" /></div>
          <div className="field-row" style={{ marginBottom: 0 }}><input value={l.sub} onChange={(e) => setLink(i, { sub: e.target.value })} placeholder="Legenda (opcional)" /></div>
        </div>
      ))}
      <button className="btn add-link" onClick={addLink}>+ Adicionar link</button>

      <div className="admin-actions">
        <a className="btn btn-ghost" href="/links" style={{ textDecoration: "none", textAlign: "center", lineHeight: "1.4" }}>Ver página</a>
        <button className="btn btn-ghost" onClick={logout}>Sair</button>
        <button className="btn btn-primary" onClick={save} disabled={saving}>{saving ? "Salvando..." : "Salvar"}</button>
      </div>
      <div className="status">{status}</div>
    </div>
  );
}
