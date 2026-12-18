export function GET(request: Request) {
  const country = request.headers.get("x-vercel-ip-country") ?? request.headers.get("cf-ipcountry");
  return Response.json(
    { country: country && /^[A-Za-z]{2}$/.test(country) ? country.toUpperCase() : null },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
