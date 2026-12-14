// Vercel-style serverless token exchange. Client secret never reaches the browser.
// Env: HEVY_CLIENT_ID, HEVY_CLIENT_SECRET
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  const { code, redirect_uri } = req.body || {};
  if (!code) return res.status(400).json({ error: "code required" });
  const body = new URLSearchParams({
    grant_type: "authorization_code", code, redirect_uri,
    client_id: process.env.HEVY_CLIENT_ID, client_secret: process.env.HEVY_CLIENT_SECRET,
  });
  const r = await fetch("https://hevy.com/api/token", { method: "POST", body });
  const data = await r.json().catch(() => ({}));
  // Return only what the client needs; never echo the refresh token to storage.
  return res.status(r.ok ? 200 : 502).json(r.ok ? { access_token: data.access_token } : { error: "exchange failed" });
}
