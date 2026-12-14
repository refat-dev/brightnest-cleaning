/** POST /api/newsletter */
import type { APIRoute } from "astro";
import { isEmail, json, mutate } from "../../lib/store";
export const prerender = false;
export const POST: APIRoute = async ({ request }) => {
  const { email } = await request.json().catch(() => ({}));
  if (!isEmail(email)) return json({ error: "Please enter a valid email." }, 422);
  const dup = await mutate((db) => { const e = email.trim().toLowerCase(); if (db.newsletter.some((n) => n.email === e)) return true; db.newsletter.push({ email: e, at: new Date().toISOString() }); return false; });
  return json({ message: dup ? "You're already subscribed!" : "Subscribed — sparkling tips incoming ✨" }, dup ? 200 : 201);
};
