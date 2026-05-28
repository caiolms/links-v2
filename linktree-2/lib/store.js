import { promises as fs } from "fs";
import path from "path";

const FILE = path.join(process.cwd(), "data", "config.json");

export const DEFAULT_CONFIG = {
  name: "Caio Lima",
  bio: "Aprenda como construo capital de marca pessoal que gera riqueza",
  avatar: "",
  ig: "https://instagram.com/",
  yt: "https://youtube.com/",
  links: [
    { icon: "user", bg: "#1a1a1d", img: "", title: "Programa Principal", sub: "Entre na lista de espera 1:1", url: "https://" },
    { icon: "spark", bg: "#000000", img: "", title: "Assine a Newsletter", sub: "Conteúdo semanal", url: "https://" },
    { icon: "play", bg: "#ff0000", img: "", title: "Inscreva-se no YouTube", sub: "Veja meu canal", url: "https://youtube.com/" },
    { icon: "chat", bg: "#5865f2", img: "", title: "Entre na Comunidade", sub: "Networking gratuito", url: "https://discord.gg/" },
    { icon: "music", bg: "#1db954", img: "", title: "Minha Playlist no Spotify", sub: "", url: "https://spotify.com/" },
  ],
};

export async function readConfig() {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    return JSON.parse(raw);
  } catch {
    return DEFAULT_CONFIG;
  }
}

export async function writeConfig(cfg) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(cfg, null, 2), "utf8");
  return cfg;
}
