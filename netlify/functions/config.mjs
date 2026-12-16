export default async () => Response.json({ clientId: process.env.HEVY_CLIENT_ID || null });
