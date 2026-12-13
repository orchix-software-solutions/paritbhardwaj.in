import { cookies } from "next/headers";

// Only real posts get a counter, so nobody can create keys by calling made-up slugs.
const slugs = new Set(["hipaa-guide-for-software-engineers"]);

// Shared count lives in Upstash Redis (REST, no SDK). Vercel's integration names the vars KV_*; Upstash's own names work too.
const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

// ponytail: without the env vars (local dev) counts sit in memory and reset on restart. Never rely on this in production.
const memory = new Map<string, number>();

async function redis(command: "get" | "incr", key: string): Promise<number> {
  if (!url || !token) {
    if (command === "incr") memory.set(key, (memory.get(key) ?? 0) + 1);
    return memory.get(key) ?? 0;
  }
  const res = await fetch(`${url}/${command}/${key}`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
  if (!res.ok) throw new Error(`likes store: ${res.status}`);
  return Number((await res.json()).result ?? 0);
}

export async function GET(_req: Request, ctx: RouteContext<"/api/likes/[slug]">) {
  const { slug } = await ctx.params;
  if (!slugs.has(slug)) return Response.json({ error: "unknown post" }, { status: 404 });
  const liked = (await cookies()).has(`liked-${slug}`);
  return Response.json({ count: await redis("get", `likes:${slug}`), liked });
}

export async function POST(_req: Request, ctx: RouteContext<"/api/likes/[slug]">) {
  const { slug } = await ctx.params;
  if (!slugs.has(slug)) return Response.json({ error: "unknown post" }, { status: 404 });
  const jar = await cookies();
  // ponytail: one like per browser, enforced by a cookie. Clearing cookies allows another; per-person limits would need sign-in.
  if (jar.has(`liked-${slug}`)) return Response.json({ count: await redis("get", `likes:${slug}`), liked: true });
  const count = await redis("incr", `likes:${slug}`);
  jar.set(`liked-${slug}`, "1", { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 60 * 60 * 24 * 365 * 5, path: "/" });
  return Response.json({ count, liked: true });
}
