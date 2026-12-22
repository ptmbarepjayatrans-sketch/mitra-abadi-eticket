import { json, cookie, hash } from "../../_lib/helpers.js";
export async function onRequestPost({ request, env }) {
  const token = cookie(request, "ma_admin");
  if (token) await env.DB.prepare("DELETE FROM admin_sessions WHERE token_hash = ?").bind(await hash(token)).run();
  return json({ ok: true }, 200, { "set-cookie": "ma_admin=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0" });
}
