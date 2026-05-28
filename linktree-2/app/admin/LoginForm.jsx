"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit() {
    setErr("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        router.refresh();
      } else {
        const d = await res.json().catch(() => ({}));
        setErr(d.error || "Falha no login.");
      }
    } catch {
      setErr("Erro de conexão.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-card">
      <h1>Acesso restrito</h1>
      <p>Entre para editar seus links.</p>
      <div className="field-row">
        <label>E-mail</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
          placeholder="seu@email.com" onKeyDown={(e) => e.key === "Enter" && submit()} />
      </div>
      <div className="field-row">
        <label>Senha</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••" onKeyDown={(e) => e.key === "Enter" && submit()} />
      </div>
      <button className="btn btn-primary" onClick={submit} disabled={loading}>
        {loading ? "Entrando..." : "Entrar"}
      </button>
      {err ? <div className="status err">{err}</div> : null}
    </div>
  );
}
