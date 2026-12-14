/** POST /api/contact — contact / quote requests (honeypot protected). */
import type { APIRoute } from "astro";
import { isEmail, json, mutate, txt } from "../../lib/store";
export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const b = await request.json().catch(() => ({}));
  if (b.website) return json({ message: "Thanks!" });
  const name = txt(b.name, 2, 100), message = txt(b.message, 10, 3000);
  if (!name || !isEmail(b.email) || !message) return json({ error: "Please add your name, a valid email and a message (10+ characters)." }, 422);
  await mutate((db) => db.messages.push({ name, email: b.email.trim(), phone: txt(b.phone, 0, 20), message, createdAt: new Date().toISOString() }));
  return json({ message: `Thanks ${name.split(" ")[0]}! We'll be in touch within 2 business hours.` }, 201);
};
