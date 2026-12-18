// Public shop endpoints gateway: products, checkout, and order status.
import { isSameOrigin, preflight, protect } from "@/lib/api-guard";

const LIMIT = 8 * 1024;
const ORDER = /^orders\/[0-9a-f-]{36}$/;
const CANCEL = /^orders\/[0-9a-f-]{36}\/cancel$/;
const IMAGE = /^products\/[a-z0-9-]{2,40}\/image$/;

const json = (body: object, status: number) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

function allowed(path: string, method: string) {
  if (method === "GET") {
    return path === "products" || ORDER.test(path) || IMAGE.test(path);
  }
  if (method === "POST") {
    return path === "checkout" || CANCEL.test(path);
  }
  return false;
}

async function handle(
  request: Request,
  context: { params: Promise<{ path: string[] }> },
) {
  const path = (await context.params).path.join("/");
  const method = request.method;

  if (!allowed(path, method)) return json({ error: "Not found" }, 404);
  if (method === "POST" && !isSameOrigin(request)) {
    return json({ error: "Please order from this site." }, 403);
  }

  if (!process.env.BACKEND_API_URL) {
    return json({ error: "Ordering is not available yet. Please explore the collection and check back later." }, 503);
  }
  const origin = process.env.BACKEND_API_URL.replace(/\/$/, "");
  const headers: Record<string, string> = { accept: "application/json" };
  let body: string | undefined;

  if (method === "POST") {
    body = await request.text();
    if (body.length > LIMIT) return json({ error: "That order is too large." }, 413);
    headers["content-type"] = "application/json";
    const key = request.headers.get("idempotency-key");
    if (key) headers["idempotency-key"] = key;
  }

  const query = new URL(request.url).search;

  try {
    const upstream = await fetch(`${origin}/shop/${path}${query}`, {
      method,
      headers,
      body,
      cache: "no-store",
    });

    if (IMAGE.test(path) && upstream.ok) {
      return new Response(upstream.body, {
        status: upstream.status,
        headers: {
          "content-type": upstream.headers.get("content-type") ?? "image/png",
          "Cache-Control": upstream.headers.get("cache-control") ?? "public, max-age=60",
        },
      });
    }

    const text = await upstream.text();
    return new Response(text || null, {
      status: upstream.status,
      headers: { "content-type": "application/json", "Cache-Control": "no-store" },
    });
  } catch {
    return json(
      { error: "We couldn’t reach the servers. Please try again in a moment." },
      503,
    );
  }
}

const guarded = protect(handle, (request) =>
  request.method === "GET"
    ? { bucket: "read", cors: "public" }
    : { bucket: "checkout", cors: "same-origin" },
);

export const GET = guarded;
export const POST = guarded;
export const OPTIONS = (request: Request) => preflight(request, "public", ["GET"]);
