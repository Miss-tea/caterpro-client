import { authClient } from "./auth-client";

export async function api(path: string, init: RequestInit = {}, isPrivate = false) {
  const headers = new Headers(init.headers);
  if (init.body) headers.set("Content-Type", "application/json");
  if (isPrivate) {
    const { data } = await authClient.token();
    if (data) headers.set("Authorization", `Bearer ${data.token}`);
  }
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, { ...init, headers, cache: "no-store" });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Request failed");
  return json;
}
