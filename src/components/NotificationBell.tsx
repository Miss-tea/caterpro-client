"use client";
import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import { api } from "@/lib/api";

type Note = { _id: string; text: string; read: boolean };

export default function NotificationBell() {
  const [items, setItems] = useState<Note[]>([]);
  const load = () => api("/api/notifications", {}, true).then(setItems).catch(() => {});

  useEffect(() => {
    load();
    const timer = setInterval(load, 30000);
    return () => clearInterval(timer);
  }, []);

  const unread = items.filter((n) => !n.read).length;

  async function read(id: string) {
    await api(`/api/notifications/${id}/read`, { method: "PATCH" }, true).catch(() => {});
    load();
  }

  return (
    <details className="relative">
      <summary aria-label={`Notifications, ${unread} unread`} className="flex cursor-pointer list-none items-center gap-1">
        <Bell />
        {unread > 0 && <span className="rounded-full bg-turmeric px-2 text-xs font-bold text-ink">{unread}</span>}
      </summary>
      <div className="absolute left-0 z-50 mt-2 max-h-80 w-72 overflow-y-auto rounded-xl bg-white p-3 text-ink shadow-lg md:left-auto md:right-0">
        {items.length === 0 && <p>No notifications yet.</p>}
        {items.slice(0, 15).map((n) => (
          <button key={n._id} onClick={() => !n.read && read(n._id)}
            className={`block w-full border-b py-2 text-left text-sm ${n.read ? "opacity-60" : "font-semibold"}`}>{n.text}</button>
        ))}
      </div>
    </details>
  );
}
