import { readConfig } from "@/lib/store";
import { ICONS, isLight } from "@/lib/icons.jsx";

export const dynamic = "force-dynamic";

const IG_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
const YT_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22.5 7s-.2-1.5-.9-2.1c-.8-.8-1.7-.8-2.1-.9C16.7 3.7 12 3.7 12 3.7s-4.7 0-7.5.3c-.4 0-1.3.1-2.1.9C1.7 5.5 1.5 7 1.5 7S1.3 8.8 1.3 10.5v1.3C1.3 13.5 1.5 15 1.5 15s.2 1.5.9 2.1c.8.8 1.9.8 2.4.9 1.7.2 7.2.3 7.2.3s4.7 0 7.5-.3c.4 0 1.3-.1 2.1-.9.7-.6.9-2.1.9-2.1s.2-1.7.2-3.5v-1.3C22.7 8.8 22.5 7 22.5 7z"/><polygon points="9.8 8.5 15.5 11.8 9.8 15" fill="currentColor" stroke="none"/></svg>';

function iconSVG(l) {
  if (l.img) return null;
  const color = isLight(l.bg) ? "#111" : "#fff";
  return `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[l.icon] || ICONS.link}</svg>`;
}

export default async function LinksPage() {
  const cfg = await readConfig();
  const initials = (cfg.name || "?").trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="wrap">
      <div className="profile">
        {cfg.avatar ? (
          <img className="avatar" src={cfg.avatar} alt="" />
        ) : (
          <div className="avatar avatar-fallback">{initials || "?"}</div>
        )}
        <div className="name">{cfg.name || "Seu Nome"}</div>
        {cfg.bio ? <div className="bio">{cfg.bio}</div> : null}
        <div className="socials">
          {cfg.ig ? <a href={cfg.ig} target="_blank" rel="noreferrer" aria-label="Instagram" dangerouslySetInnerHTML={{ __html: IG_SVG }} /> : null}
          {cfg.yt ? <a href={cfg.yt} target="_blank" rel="noreferrer" aria-label="YouTube" dangerouslySetInnerHTML={{ __html: YT_SVG }} /> : null}
        </div>
      </div>

      <div className="links">
        {(cfg.links || []).map((l, i) => (
          <a key={i} className="link-btn" href={l.url || "#"} target="_blank" rel="noreferrer" style={{ animationDelay: `${0.07 * i + 0.15}s` }}>
            <span className="link-icon" style={{ background: l.bg || "#1a1a1d" }}>
              {l.img ? <img src={l.img} alt="" /> : <span dangerouslySetInnerHTML={{ __html: iconSVG(l) }} />}
            </span>
            <span className="link-text">
              <span className="link-title">{l.title || "Link"}</span>
              {l.sub ? <span className="link-sub">{l.sub}</span> : null}
            </span>
            <span className="link-arrow">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17 17 7M7 7h10v10" /></svg>
            </span>
          </a>
        ))}
      </div>

      <div className="footer">© {cfg.name || "Caio Lima"}</div>
    </div>
  );
}
