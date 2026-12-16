export default async (req) => {
  if (req.method !== "POST") return Response.json({ error: "method" }, { status: 405 });
  const { code, redirect_uri } = await req.json().catch(() => ({}));
  if (!code) return Response.json({ error: "code required" }, { status: 400 });
  const body = new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri,
    client_id: process.env.HEVY_CLIENT_ID, client_secret: process.env.HEVY_CLIENT_SECRET });
  const r = await fetch("https://hevy.com/api/token", { method: "POST", body });
  const data = await r.json().catch(() => ({}));
  return Response.json(r.ok ? { access_token: data.access_token } : { error: "exchange failed" }, { status: r.ok ? 200 : 502 });
};
