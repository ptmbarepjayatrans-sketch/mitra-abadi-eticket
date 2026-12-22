import { json, requireAdmin } from "../../_lib/helpers.js";
const allowed = new Set(["hiace-commuter.png","hiace-premio.png","innova-zenix.png","elf-microbus.png","medium-bus.png","big-bus-jetbus5.png"]);
const clean = v => String(v ?? "").trim().slice(0,500);
export async function onRequestGet({ request, env }) {
  if (!await requireAdmin(request, env)) return json({ error:"Akses admin diperlukan." },401);
  const { results=[] } = await env.DB.prepare("SELECT * FROM tickets ORDER BY created_at DESC LIMIT 200").all();
  return json({ tickets: results });
}
export async function onRequestPost({ request, env }) {
  if (!await requireAdmin(request, env)) return json({ error:"Akses admin diperlukan." },401);
  let b; try { b=await request.json(); } catch { return json({error:"Data tidak valid."},400); }
  const required=["customer_name","phone","origin","destination","travel_date"];
  if (required.some(k=>!clean(b[k]))) return json({error:"Nama, WhatsApp, asal, tujuan, dan tanggal wajib diisi."},400);
  const payment=["pending","dp_confirmed","paid"].includes(b.payment_status)?b.payment_status:"pending";
  const vehicle=allowed.has(b.vehicle)?b.vehicle:"hiace-commuter.png";
  const id=crypto.randomUUID(), day=String(b.travel_date).replace(/-/g,"");
  const suffix=Array.from(crypto.getRandomValues(new Uint8Array(4)),x=>x.toString(16).padStart(2,"0")).join("").slice(0,6).toUpperCase();
  const ticketNo="MAT-"+day+"-"+suffix, booking="MAB-"+suffix;
  const issued=payment==="pending"?null:new Date().toISOString();
  const pax=Math.max(1,Math.min(60,Number(b.passenger_count)||1));
  const fare=Math.max(0,Math.min(1000000000,Math.round(Number(b.fare)||0)));
  try {
    await env.DB.prepare("INSERT INTO tickets (id,ticket_no,customer_name,phone,passenger_count,origin,destination,travel_date,departure_time,vehicle,seat,fare,payment_status,notes,booking_code,issued_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
      .bind(id,ticketNo,clean(b.customer_name),clean(b.phone),pax,clean(b.origin),clean(b.destination),clean(b.travel_date),clean(b.departure_time)||"06:00",vehicle,clean(b.seat),fare,payment,clean(b.notes),booking,issued).run();
    await env.DB.prepare("INSERT INTO ticket_audit (ticket_id,action,detail) VALUES (?,?,?)").bind(id,"created",payment).run();
    const row=await env.DB.prepare("SELECT * FROM tickets WHERE id=?").bind(id).first();
    return json({ ticket:row, public_url:issued?("/t/"+id):null },201);
  } catch(e) { return json({error:"Gagal menyimpan tiket. "+String(e.message||e)},500); }
}
