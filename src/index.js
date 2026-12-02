const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type,X-Admin-Password"
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders }
  });
}
function authorized(request, env) {
  const expected = env.ADMIN_PASSWORD;
  return !!expected && request.headers.get("X-Admin-Password") === expected;
}
async function readBody(request) {
  try { return await request.json(); } catch { return {}; }
}
async function listProducts(env) {
  const rows = await env.DB.prepare(
    "SELECT id,name,description,price,image_url FROM products WHERE active=1 ORDER BY id DESC"
  ).all();
  return rows.results || [];
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

    try {
      if (url.pathname === "/api/products" && request.method === "GET") {
        return json(await listProducts(env));
      }

      if (url.pathname === "/api/admin/login" && request.method === "POST") {
        const body = await readBody(request);
        if (!env.ADMIN_PASSWORD || body.password !== env.ADMIN_PASSWORD) return json({ error: "Kata sandi salah." }, 401);
        return json({ ok: true });
      }

      if (url.pathname === "/api/admin/products" && request.method === "GET") {
        if (!authorized(request, env)) return json({ error: "Tidak diizinkan." }, 401);
        const rows = await env.DB.prepare("SELECT id,name,description,price,image_url,active FROM products ORDER BY id DESC").all();
        return json(rows.results || []);
      }

      if (url.pathname === "/api/admin/products" && request.method === "POST") {
        if (!authorized(request, env)) return json({ error: "Tidak diizinkan." }, 401);
        const b = await readBody(request);
        if (!b.name || !Number.isFinite(Number(b.price)) || Number(b.price) < 0) return json({ error: "Nama dan harga wajib diisi." }, 400);
        const result = await env.DB.prepare(
          "INSERT INTO products (name,description,price,image_url,active) VALUES (?,?,?,?,1)"
        ).bind(String(b.name).slice(0,120), String(b.description || "").slice(0,1000), Math.round(Number(b.price)), String(b.image_url || "").slice(0,1000)).run();
        return json({ ok: true, id: result.meta.last_row_id });
      }

      const match = url.pathname.match(/^\/api\/admin\/products\/(\d+)$/);
      if (match && request.method === "PUT") {
        if (!authorized(request, env)) return json({ error: "Tidak diizinkan." }, 401);
        const b = await readBody(request);
        if (!b.name || !Number.isFinite(Number(b.price)) || Number(b.price) < 0) return json({ error: "Nama dan harga wajib diisi." }, 400);
        await env.DB.prepare("UPDATE products SET name=?,description=?,price=?,image_url=?,active=? WHERE id=?")
          .bind(String(b.name).slice(0,120), String(b.description || "").slice(0,1000), Math.round(Number(b.price)), String(b.image_url || "").slice(0,1000), b.active === false ? 0 : 1, Number(match[1])).run();
        return json({ ok: true });
      }
      if (match && request.method === "DELETE") {
        if (!authorized(request, env)) return json({ error: "Tidak diizinkan." }, 401);
        await env.DB.prepare("DELETE FROM products WHERE id=?").bind(Number(match[1])).run();
        return json({ ok: true });
      }

      return env.ASSETS.fetch(request);
    } catch (err) {
      return json({ error: "Terjadi kesalahan server.", detail: String(err?.message || err) }, 500);
    }
  }
};
