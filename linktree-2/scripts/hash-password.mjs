// Uso: node scripts/hash-password.mjs "suaSenhaAqui"
// ou:  npm run hash "suaSenhaAqui"
// Copie a linha gerada para o seu .env.local (e nas variáveis da Vercel).
import bcrypt from "bcryptjs";

const senha = process.argv[2];
if (!senha) {
  console.error('Uso: npm run hash "suaSenha"');
  process.exit(1);
}
const hash = bcrypt.hashSync(senha, 12);
const b64 = Buffer.from(hash).toString("base64");
console.log("\nCole esta linha no .env.local:\n");
console.log("ADMIN_PASSWORD_HASH_B64=" + b64 + "\n");
