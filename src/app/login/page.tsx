"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await authClient.signIn.email(form);
    if (error) return toast.error(error.message || "Login failed");
    toast.success("Welcome back");
    router.push("/dashboard");
  }
  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="text-4xl font-bold">Welcome back</h1>
      <form onSubmit={submit} className="mt-6 grid gap-4">
        <input type="email" required placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-xl border p-3" />
        <input type="password" required placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="rounded-xl border p-3" />
        <button className="btn-primary" type="submit">Login</button>
      </form>
      <button className="btn mt-4 w-full border-2 border-enamel" onClick={() => authClient.signIn.social({ provider: "google", callbackURL: "/dashboard" })}>Continue with Google</button>
    </main>
  );
}
