"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, UtensilsCrossed } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import NotificationBell from "@/components/NotificationBell";

const links = [["Home", "/"], ["Catering Services", "/packages"], ["About Us", "/about"], ["Contact", "/contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { data: session } = authClient.useSession();
  return (
    <header className="sticky top-0 z-50 bg-enamel text-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 p-4">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold">
          <UtensilsCrossed className="text-turmeric" /> CaterPro
        </Link>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
        <div className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 md:flex md:w-auto md:flex-row md:items-center`}>
          {links.map(([name, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="hover:text-turmeric">{name}</Link>
          ))}
          {session && <NotificationBell />}
          {session ? (
            <details className="relative">
              <summary className="cursor-pointer list-none">
                <img src={session.user.image || "https://placehold.co/40"} alt={session.user.name} className="size-10 rounded-full object-cover" />
              </summary>
              <div className="absolute right-0 mt-2 flex w-40 flex-col gap-2 rounded-xl bg-white p-3 text-ink shadow-lg">
                <Link href="/dashboard">Dashboard</Link>
                <button className="text-left text-chili" onClick={() => authClient.signOut({ fetchOptions: { onSuccess: () => location.assign("/") } })}>Logout</button>
              </div>
            </details>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link href="/register" className="btn bg-turmeric text-ink">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
