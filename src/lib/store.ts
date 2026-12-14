/** JSON-file store with serialised writes (server only). */
import { promises as fs } from "node:fs";
import path from "node:path";

type DB = { bookings: any[]; messages: any[]; newsletter: any[] };
const FILE = path.resolve(process.env.DATA_FILE || "./data/store.json");
let q: Promise<unknown> = Promise.resolve();
const read = async (): Promise<DB> => { try { return { bookings: [], messages: [], newsletter: [], ...JSON.parse(await fs.readFile(FILE, "utf8")) }; } catch { return { bookings: [], messages: [], newsletter: [] }; } };
export function mutate<T>(fn: (db: DB) => T): Promise<T> {
  const run = q.then(async () => { const db = await read(); const r = fn(db); await fs.mkdir(path.dirname(FILE), { recursive: true }); await fs.writeFile(FILE, JSON.stringify(db, null, 2)); return r; });
  q = run.catch(() => {}); return run;
}
export const isEmail = (v: unknown): v is string => typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const txt = (v: unknown, min = 1, max = 500) => (typeof v === "string" && v.trim().length >= min && v.trim().length <= max ? v.trim() : null);
export const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
