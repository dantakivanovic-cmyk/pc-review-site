/* ============================================================
   PC review — API на Cloudflare Workers + D1
   Эндпоинты:
     GET  /api/health
     POST /api/submit-order
     GET  /api/orders            (X-Admin-Secret)
     POST /api/visitors/register
     GET  /api/visitors/today
   ============================================================ */

const ALLOWED_ORIGINS = new Set([
  "https://dantakivanovic-cmyk.github.io",
  "http://localhost:8787",
  "http://127.0.0.1:8787",
  "http://localhost:3000",
]);

const MAX_ORDERS_PER_HOUR = 5;

const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
  "referrer-policy": "no-referrer",
};

function corsHeaders(origin) {
  if (!origin || !ALLOWED_ORIGINS.has(origin)) return {};
  return {
    "access-control-allow-origin": origin,
    "access-control-allow-methods": "GET, POST, OPTIONS",
    "access-control-allow-headers": "content-type, x-admin-secret",
    "access-control-max-age": "86400",
    vary: "Origin",
  };
}

function json(data, status = 200, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...JSON_HEADERS, ...corsHeaders(origin) },
  });
}

function isAllowedOrigin(origin) {
  return !origin || ALLOWED_ORIGINS.has(origin);
}

/* Московская дата без перехода на летнее время (UTC+3) */
function todayMoscow() {
  const shifted = Date.now() + 3 * 60 * 60 * 1000;
  return new Date(shifted).toISOString().slice(0, 10);
}

function moscowStamp() {
  const shifted = Date.now() + 3 * 60 * 60 * 1000;
  return new Date(shifted).toISOString().slice(0, 16).replace("T", " ");
}

async function sha256(value) {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function clean(value, max) {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function visitorHash(request, env) {
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const ua = (request.headers.get("user-agent") || "unknown").slice(0, 300);
  const salt = env.VISITOR_SALT || "pc-review";
  return sha256(`${salt}|${ip}|${ua}|${todayMoscow()}`);
}

async function notifyVK(order, env) {
  if (!env.VK_ACCESS_TOKEN || !env.ADMIN_VK_ID) return;

  const lines = [
    "Новая заявка с сайта PC review",
    `Имя: ${order.name}`,
    `Телефон: ${order.phone}`,
  ];
  if (order.email) lines.push(`Email: ${order.email}`);
  if (order.build) lines.push(`Сборка: ${order.build}`);
  if (order.budget) lines.push(`Бюджет: ${order.budget}`);
  if (order.message) lines.push(`Сообщение: ${order.message}`);
  lines.push(`Время (МСК): ${moscowStamp()}`);

  const body = new URLSearchParams({
    access_token: env.VK_ACCESS_TOKEN,
    user_id: env.ADMIN_VK_ID,
    message: lines.join("\n").slice(0, 4000),
    random_id: String(Math.floor(Math.random() * 2147483647)),
    v: "5.199",
  });

  try {
    const response = await fetch("https://api.vk.com/method/messages.send", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body,
    });
    const result = await response.json().catch(() => null);
    if (!result || result.error) {
      console.error("[VK]", JSON.stringify(result ? result.error : "empty response"));
    }
  } catch (error) {
    console.error("[VK] send failed", error);
  }
}

async function handleHealth(env, origin) {
  try {
    await env.DB.prepare("SELECT 1").first();
  } catch (error) {
    console.error("[HEALTH] D1", error);
    return json({ ok: false, error: "База данных недоступна." }, 503, origin);
  }
  return json(
    { ok: true, service: "pc-review-api", time: new Date().toISOString() },
    200,
    origin
  );
}

async function handleSubmit(request, env, ctx) {
  const origin = request.headers.get("origin");
  if (!isAllowedOrigin(origin)) {
    return json({ error: "Origin not allowed." }, 403, origin);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Некорректный запрос." }, 400, origin);
  }
  if (!body || typeof body !== "object") {
    return json({ error: "Некорректный запрос." }, 400, origin);
  }

  /* Ловушка для ботов: поле скрыто от людей */
  if (clean(body.company, 100)) {
    return json({ success: true }, 200, origin);
  }

  if (body.agreement !== true) {
    return json({ error: "Нужно согласие на обработку данных." }, 400, origin);
  }

  const name = clean(body.name, 80);
  const phone = clean(body.phone, 30);
  const email = clean(body.email, 120);
  const build = clean(body.build, 80);
  const budget = clean(body.budget, 40);
  const message = clean(body.message, 2000);
  const digits = phone.replace(/\D/g, "");

  if (name.length < 2) {
    return json({ error: "Укажите имя." }, 400, origin);
  }
  if (digits.length !== 11) {
    return json({ error: "Укажите телефон полностью." }, 400, origin);
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "Проверьте email." }, 400, origin);
  }

  const ipHash = await visitorHash(request, env);
  const recent = await env.DB.prepare(
    `SELECT COUNT(*) AS n FROM orders
     WHERE ip_hash = ? AND created_at > datetime('now', '-1 hour')`
  )
    .bind(ipHash)
    .first();

  if (Number(recent && recent.n) >= MAX_ORDERS_PER_HOUR) {
    return json(
      { error: "Слишком много заявок за короткое время. Позвоните нам." },
      429,
      origin
    );
  }

  const userAgent = (request.headers.get("user-agent") || "").slice(0, 300);
  const result = await env.DB.prepare(
    `INSERT INTO orders
       (name, phone, email, build, budget, message, ip_hash, user_agent, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`
  )
    .bind(name, phone, email, build, budget, message, ipHash, userAgent)
    .run();

  const order = { name, phone, email, build, budget, message };
  if (ctx && typeof ctx.waitUntil === "function") {
    ctx.waitUntil(notifyVK(order, env));
  } else {
    await notifyVK(order, env);
  }

  return json(
    { success: true, id: (result.meta && result.meta.last_row_id) || null },
    200,
    origin
  );
}

async function handleOrders(request, env, origin) {
  const secret = request.headers.get("x-admin-secret") || "";
  if (!env.ADMIN_SECRET || !safeEqual(secret, env.ADMIN_SECRET)) {
    return json({ error: "Доступ запрещён." }, 401, origin);
  }

  const rows = await env.DB.prepare(
    `SELECT id, name, phone, email, build, budget, message, created_at
     FROM orders ORDER BY id DESC LIMIT 200`
  ).all();

  return json({ orders: rows.results || [] }, 200, origin);
}

async function handleRegister(request, env) {
  const origin = request.headers.get("origin");
  if (!isAllowedOrigin(origin)) {
    return json({ error: "Origin not allowed." }, 403, origin);
  }

  const fingerprint = await visitorHash(request, env);
  const date = todayMoscow();

  await env.DB.prepare(
    `INSERT INTO visitors (fingerprint, visit_date)
     VALUES (?, ?)
     ON CONFLICT(fingerprint, visit_date)
     DO UPDATE SET last_seen = datetime('now')`
  )
    .bind(fingerprint, date)
    .run();

  return json({ success: true }, 200, origin);
}

async function handleToday(env, origin) {
  const row = await env.DB.prepare(
    "SELECT COUNT(*) AS count FROM visitors WHERE visit_date = ?"
  )
    .bind(todayMoscow())
    .first();

  return json({ count: Number(row && row.count) || 0 }, 200, origin);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get("origin");

    if (request.method === "OPTIONS") {
      if (!isAllowedOrigin(origin)) {
        return new Response(null, { status: 403 });
      }
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    try {
      if (url.pathname === "/api/health" && request.method === "GET") {
        return await handleHealth(env, origin);
      }
      if (url.pathname === "/api/submit-order" && request.method === "POST") {
        return await handleSubmit(request, env, ctx);
      }
      if (url.pathname === "/api/orders" && request.method === "GET") {
        return await handleOrders(request, env, origin);
      }
      if (url.pathname === "/api/visitors/register" && request.method === "POST") {
        return await handleRegister(request, env);
      }
      if (url.pathname === "/api/visitors/today" && request.method === "GET") {
        return await handleToday(env, origin);
      }

      return json({ error: "Не найдено." }, 404, origin);
    } catch (error) {
      console.error("[API]", error);
      return json({ error: "Внутренняя ошибка сервера." }, 500, origin);
    }
  },
};
