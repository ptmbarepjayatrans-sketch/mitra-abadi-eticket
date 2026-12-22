import { json, requireAdmin } from "../../../_lib/helpers.js";
export async function onRequestPatch({ request, env, params }) {
  if (!await requireAdmin(request, env)) return json({error:"Akses admin diperlukan."},401);
  let b; try { b=await request.json(); } catch { return json({error:"Data tidak valid."},400); }
  const payment=b.payment_status;
  if (!["pending","dp_confirmed","paid"].includes(payment)) return json({error:"Status pembayaran tidak valid."},400);
  const issued=payment==="pending"?null:new Date().toISOString();
  const result=await env.DB.prepare("UPDATE tickets SET payment_status=?, issued_at=?, updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(payment,issued,params.id).run();
  if (!result.meta.changes) return json({error:"Tiket tidak ditemukan."},404);
  await env.DB.prepare("INSERT INTO ticket_audit (ticket_id,action,detail) VALUES (?,?,?)").bind(params.id,"payment_status_changed",payment).run();
  const row=await env.DB.prepare("SELECT * FROM tickets WHERE id=?").bind(params.id).first();
  return json({ticket:row,public_url:issued?("/t/"+params.id):null});
}
