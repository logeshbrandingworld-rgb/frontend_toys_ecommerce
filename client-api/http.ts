import { API } from "@/lib/config";

export async function get<T = any>(path: string): Promise<T | null> {   // server-side fetch
  try { const r = await fetch(`${API}/api${path}`, { next: { revalidate: 60 } } as RequestInit); return r.ok ? await r.json() : null; }
  catch { return null; }
}
export async function call<T = any>(path: string, { method = "GET", body, token }: { method?: string; body?: unknown; token?: string } = {}): Promise<T> {   // client-side
  const r = await fetch(`${API}/api${path}`, { method, headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Token ${token}` } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const data = r.status === 204 ? {} : await r.json().catch(() => ({}));
  if (!r.ok) throw data;
  return data as T;
}
export const errText = (e: any): string => typeof e === "string" ? e : Object.values(e || {}).flat().map(String).join(" ") || "Something went wrong.";
