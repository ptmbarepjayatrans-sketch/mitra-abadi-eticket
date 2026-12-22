import { json, hash } from "../../_lib/helpers.js";
export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_PASSWORD) return json({ error: "Password admin belum dikonfigurasi." }, 503);
  let body; try { body = await request.json(); } catch { return json({ error: "Format permintaan tidak valid." }, 400); }
  const supplied = String(body.password || "");
  if (supplied.length < 1 || supplied.length > 256) return json({ error: "Password tidak valid." }, 400);
  const a = await hash(supplied), b = await hash(env.ADMIN_PASSWORD);
  let diff = 0; for (let i=0;i<Math.max(a.length,b.length);i++) diff |= (a.charCodeAt(i)||0) ^ (b.charCodeAt(i)||0);
  if (diff !== 0) return json({ error: "Password admin salah." }, 401);
  const bytes = new Uint8Array(32); crypto.getRandomValues(bytes);
  const token = Array.from(bytes,x=>x.toString(16).padStart(2,"0")).join("");
  const tokenHash = await hash(token);
  const expires = new Date(Date.now() + 12*60*60*1000).toISOString();
  await env.DB.prepare("INSERT INTO admin_sessions (token_hash, expires_at) VALUES (?, ?)").bind(tokenHash, expires).run();
  return json({ ok: true }, 200, { "set-cookie": `ma_admin=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=43200` });
}
