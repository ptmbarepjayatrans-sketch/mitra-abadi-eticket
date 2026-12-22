import { json, ticketPublic } from "../../_lib/helpers.js";
export async function onRequestGet({ env, params }) {
  const row=await env.DB.prepare("SELECT * FROM tickets WHERE id=? AND issued_at IS NOT NULL AND payment_status IN ('dp_confirmed','paid')").bind(params.id).first();
  if (!row) return json({error:"Tiket tidak ditemukan atau belum diterbitkan."},404);
  return json({ticket:ticketPublic(row),verify_url:"/verify/"+row.id});
}
