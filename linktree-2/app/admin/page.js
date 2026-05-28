import { getSession } from "@/lib/session";
import { readConfig } from "@/lib/store";
import LoginForm from "./LoginForm";
import Editor from "./Editor";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getSession();
  if (!session) {
    return (
      <div className="wrap">
        <LoginForm />
      </div>
    );
  }
  const cfg = await readConfig();
  return (
    <div className="wrap">
      <Editor initial={cfg} email={session.email} />
    </div>
  );
}
