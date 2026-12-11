"use client";
import Link from "next/link";
import { useState } from "react";

const LINKS = [
  { href: "/#caracteristicas", label: "Características" },
  { href: "/#capturas", label: "Capturas" },
  { href: "/#faq", label: "Preguntas" },
  { href: "/soporte", label: "Soporte" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-quartz/90 backdrop-blur">
      <nav aria-label="Principal" className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold">
          <span aria-hidden="true" className="inline-block h-7 w-7 rounded-lg bg-malachite" />
          RockDex
        </Link>
        <button className="btn btn-ghost md:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          Menú
        </button>
        <ul id="menu" className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-1 border-b border-line bg-quartz p-4 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:p-0`}>
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="block py-1 font-medium hover:text-malachite-dark" onClick={() => setOpen(false)}>{l.label}</Link>
            </li>
          ))}
          <li><Link href="/#descargar" className="btn btn-primary" onClick={() => setOpen(false)}>Descargar</Link></li>
        </ul>
      </nav>
    </header>
  );
}
