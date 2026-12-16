import { isSameOrigin, preflight, protect } from "@/lib/api-guard";

const unavailable = async (request: Request): Promise<Response> => {
  if (request.method === "POST" && !isSameOrigin(request)) {
    return Response.json({ error: "Please send the request from this site." }, { status: 403 });
  }
  return Response.json(
    { error: "AMORTRAV products are not available to order. Product details and launch information are being confirmed." },
    { status: 503, headers: { "Cache-Control": "no-store" } },
  );
};

const guarded = protect(unavailable, (request) =>
  request.method === "GET" ? { bucket: "read", cors: "public" } : { bucket: "checkout", cors: "same-origin" },
);

export const GET = guarded;
export const POST = guarded;
export const OPTIONS = (request: Request) => preflight(request, "public", ["GET"]);
