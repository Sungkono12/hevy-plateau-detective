export async function onRequestGet({ env }) {
  return Response.json({ clientId: env.HEVY_CLIENT_ID || null });
}
