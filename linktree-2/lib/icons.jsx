export const ICONS = {
  star: '<path d="M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7z"/>',
  spark: '<path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19"/>',
  play: '<polygon points="6 4 20 12 6 20 6 4"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/>',
  link: '<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
  cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20"/>',
};
export const ICON_KEYS = Object.keys(ICONS);
export const SWATCHES = ["#1a1a1d", "#ff0000", "#000000", "#5865f2", "#1db954", "#e1306c", "#6c5ce7", "#0077b5", "#25d366", "#ff6b35"];

export const DETECT = [
  { re: /youtube\.com|youtu\.be/i, icon: "play", bg: "#ff0000" },
  { re: /instagram\.com/i, icon: "heart", bg: "#e1306c" },
  { re: /discord\.(gg|com)/i, icon: "chat", bg: "#5865f2" },
  { re: /spotify\.com/i, icon: "music", bg: "#1db954" },
  { re: /wa\.me|whatsapp\.com/i, icon: "chat", bg: "#25d366" },
  { re: /linkedin\.com/i, icon: "user", bg: "#0077b5" },
  { re: /beehiiv|substack|newsletter|mailchimp/i, icon: "mail", bg: "#000000" },
  { re: /tiktok\.com/i, icon: "music", bg: "#000000" },
];
export function detect(url) {
  for (const d of DETECT) if (d.re.test(url || "")) return d;
  return null;
}

export function isLight(hex) {
  if (!hex) return false;
  const c = hex.replace("#", "");
  const r = parseInt(c.substr(0, 2), 16),
    g = parseInt(c.substr(2, 2), 16),
    b = parseInt(c.substr(4, 2), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}

export function Icon({ name, color }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      dangerouslySetInnerHTML={{ __html: ICONS[name] || ICONS.link }} />
  );
}
