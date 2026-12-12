"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { RocksProvider } from "@/lib/RocksContext";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: "▦" },
  { href: "/admin/rocas", label: "Rocas", icon: "◆" },
];

export default function AdminShell({ children }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const current = NAV.find((n) => n.href === path) || NAV[0];

  return (
    <RocksProvider>
      <div className="flex min-h-screen bg-slate-100 text-slate-900">
        <aside className={`${open ? "block" : "hidden"} fixed inset-y-0 left-0 z-40 w-60 bg-slate-900 p-4 text-slate-200 md:static md:block`}>
          <p className="mb-6 text-xl font-extrabold text-white">RockDex <span className="text-xs font-medium text-emerald-400">ADMIN</span></p>
          <nav aria-label="Administración">
            <ul className="space-y-1">
              {NAV.map((n) => {
                const active = n.href === current.href;
                return (
                  <li key={n.href}>
                    <Link href={n.href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2 font-medium ${active ? "bg-emerald-500 text-slate-900" : "hover:bg-slate-800"}`}>
                      <span aria-hidden="true">{n.icon}</span>{n.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <Link href="/" className="mt-8 block text-sm text-slate-400 hover:text-white">← Volver al sitio</Link>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
            <div className="flex items-center gap-3">
              <button className="rounded border border-slate-300 px-2 py-1 md:hidden" aria-label="Abrir menú" onClick={() => setOpen(!open)}>☰</button>
              <h1 className="text-lg font-bold">{current.label}</h1>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm">Administrador</span>
          </header>
          <main className="flex-1 p-4 md:p-6">{children}</main>
        </div>
      </div>
    </RocksProvider>
  );
}
