# Caio Links — link in bio com /admin protegido

Página de links estilo "link in bio" com:

- **`/links`** — página pública (sem nenhum vestígio do admin)
- **`/admin`** — painel de edição protegido por login real (e-mail + senha)
- Autenticação no **servidor**: a senha nunca aparece no navegador nem no código (fica como hash bcrypt em variável de ambiente)
- Sessão por cookie HTTP-only assinado
- Edição de foto, nome, bio, redes sociais e links (com detecção automática de ícone/cor pela URL)

A raiz `/` redireciona para `/links`.

---

## Rodar localmente

Pré-requisito: Node.js 18+ instalado.

```bash
npm install
npm run dev
```

Acesse:
- http://localhost:3000/links — página pública
- http://localhost:3000/admin — login do painel

O login já está configurado com o seu e-mail e senha (veja `.env.local`).

---

## Trocar a senha

Por segurança, recomendo trocar a senha. Gere um novo hash:

```bash
npm run hash "minhaNovaSenha"
```

Copie a linha `ADMIN_PASSWORD_HASH_B64=...` que ele imprime e substitua a existente no `.env.local`.
Para trocar o e-mail, basta editar `ADMIN_EMAIL` no `.env.local`.

> O hash é codificado em base64 de propósito: assim o Next.js não confunde os caracteres `$` do bcrypt com variáveis de ambiente.

---

## Publicar na Vercel (grátis)

1. Suba este projeto para um repositório no GitHub (o `.gitignore` já evita vazar o `.env.local`).
2. Em vercel.com, importe o repositório.
3. Em **Settings → Environment Variables**, adicione as três variáveis que estão no seu `.env.local`:
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD_HASH_B64`
   - `SESSION_SECRET`
4. Deploy. Seu site fica em `https://seu-projeto.vercel.app/links` e o painel em `/admin`.

> Observação sobre os dados: os links são salvos em `data/config.json`. Em hospedagens com sistema de arquivos efêmero (como a Vercel), edições feitas em produção podem não persistir após novos deploys. Quando quiser persistência garantida em produção, dá pra trocar o `lib/store.js` por um banco (Vercel KV, Postgres, Supabase, etc.) — me avise que eu adapto.

---

## Estrutura

```
app/
  page.js              -> redireciona / para /links
  links/page.js        -> página pública
  admin/page.js        -> checa sessão: mostra login ou editor
  admin/LoginForm.jsx  -> formulário de login
  admin/Editor.jsx     -> painel de edição
  api/auth/login       -> valida e-mail/senha, cria sessão
  api/auth/logout      -> encerra sessão
  api/links            -> GET público / POST protegido (salvar)
lib/
  session.js           -> cria/verifica cookie de sessão (JWT)
  store.js             -> lê/grava os links
  icons.jsx            -> ícones e detecção por URL
data/config.json       -> conteúdo dos links
public/bg.jpg          -> imagem de fundo
```
