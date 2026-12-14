/** POST /api/booking — validates a booking, re-computes the price server-side, stores it. */
import type { APIRoute } from "astro";
import { estimate, services } from "../../lib/data";
import { isEmail, json, mutate, txt } from "../../lib/store";
export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const b = await request.json().catch(() => ({}));
  const name = txt(b.name, 2, 100), phone = txt(b.phone, 7, 20), address = txt(b.address, 5, 200), date = txt(b.date, 10, 10), time = txt(b.time, 3, 20);
  const bedrooms = Number(b.bedrooms), bathrooms = Number(b.bathrooms);
  const extras = Array.isArray(b.extras) ? b.extras.filter((e: unknown) => typeof e === "string").slice(0, 10) : [];
  const freq = ["once", "weekly", "biweekly"].includes(b.frequency) ? b.frequency : "once";
  const errors: string[] = [];
  if (!services.some((s) => s.slug === b.service)) errors.push("service");
  if (!name) errors.push("name"); if (!isEmail(b.email)) errors.push("email"); if (!phone) errors.push("phone"); if (!address) errors.push("address");
  if (!date || isNaN(Date.parse(date)) || Date.parse(date) < Date.now() - 864e5) errors.push("date (must be today or later)");
  if (!time) errors.push("time");
  if (!(bedrooms >= 1 && bedrooms <= 8) || !(bathrooms >= 1 && bathrooms <= 6)) errors.push("rooms");
  if (errors.length) return json({ error: `Please check: ${errors.join(", ")}` }, 422);

  const price = estimate(b.service, bedrooms, bathrooms, extras, freq)!;
  const ref = "BN-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  await mutate((db) => db.bookings.push({ ref, service: b.service, name, email: b.email.trim(), phone, address, date, time, bedrooms, bathrooms, extras, frequency: freq, price, notes: txt(b.notes, 0, 1000) ?? "", createdAt: new Date().toISOString() }));
  return json({ ref, price, message: `Booked! Reference ${ref}. We'll text you to confirm your ${time} arrival window.` }, 201);
};
