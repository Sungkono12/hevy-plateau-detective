// Public OAuth config for the browser. Client ID is public; secret stays server-side.
export default function handler(req, res) {
  res.status(200).json({ clientId: process.env.HEVY_CLIENT_ID || null });
}
