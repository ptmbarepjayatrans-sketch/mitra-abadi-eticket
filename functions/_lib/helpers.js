export const json = (data, status = 200, extra = {}) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra } });
export const html = (body, status = 200) => new Response(body, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", "referrer-policy": "same-origin", "x-robots-tag": "noindex, nofollow" } });
export const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
export const hash = async value => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)))).map(x => x.toString(16).padStart(2,"0")).join("");
export const cookie = (request, name) => (request.headers.get("Cookie") || "").split(";").map(x => x.trim()).find(x => x.startsWith(name + "="))?.slice(name.length + 1) || "";
export async function adminSession(request, env) {
  const token = cookie(request, "ma_admin");
  if (!token || !env.DB) return null;
  const tokenHash = await hash(token);
  const row = await env.DB.prepare("SELECT token_hash, expires_at FROM admin_sessions WHERE token_hash = ? AND expires_at > ?").bind(tokenHash, new Date().toISOString()).first();
  return row ? { tokenHash } : null;
}
export async function requireAdmin(request, env) {
  const session = await adminSession(request, env);
  return session || null;
}
export const ticketPublic = row => ({
  id: row.id, ticket_no: row.ticket_no, customer_name: row.customer_name, phone: row.phone,
  passenger_count: row.passenger_count, origin: row.origin, destination: row.destination,
  travel_date: row.travel_date, departure_time: row.departure_time, vehicle: row.vehicle,
  seat: row.seat, fare: row.fare, payment_status: row.payment_status, notes: row.notes,
  booking_code: row.booking_code, issued_at: row.issued_at
});
