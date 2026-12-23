"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", image: "" });
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await authClient.signUp.email(form);
    if (error) return toast.error(error.message || "Registration failed");
    toast.success("Account created");
    router.push("/dashboard");
  }
  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="text-4xl font-bold">Create account</h1>
      <form onSubmit={submit} className="mt-6 grid gap-4">
        {(["name", "email", "password", "phone", "image"] as const).map((key) => (
          <input key={key} type={key === "password" ? "password" : key === "email" ? "email" : "text"}
            required={key !== "image" && key !== "phone"} placeholder={key === "image" ? "Profile image URL (optional)" : key[0].toUpperCase() + key.slice(1)}
            value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            className="rounded-xl border p-3" />
        ))}
        <button className="btn-primary" type="submit">Register</button>
      </form>
      <button className="btn mt-4 w-full border-2 border-enamel" onClick={() => authClient.signIn.social({ provider: "google", callbackURL: "/dashboard" })}>Continue with Google</button>
    </main>
  );
}
