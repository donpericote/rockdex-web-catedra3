import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-basalt text-white/80">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-white">RockDex</p>
          <p className="mt-2 text-sm">{SITE.description}</p>
        </div>
        <nav aria-label="Legal y soporte">
          <p className="font-semibold text-white">Enlaces</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link className="hover:text-white" href="/soporte">Soporte</Link></li>
            <li><Link className="hover:text-white" href="/privacidad">Política de privacidad</Link></li>
            <li><Link className="hover:text-white" href="/terminos">Términos y condiciones</Link></li>
            <li><Link className="hover:text-white" href="/desregistro">Eliminar mi cuenta</Link></li>
          </ul>
        </nav>
        <div>
          <p className="font-semibold text-white">Contacto</p>
          <p className="mt-2 text-sm"><a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          <p className="mt-1 text-sm">Antofagasta, Chile</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs">
        © 2026 RockDex. Proyecto académico UCN. <Link href="/admin" className="underline">Panel admin</Link>
      </div>
    </footer>
  );
}
