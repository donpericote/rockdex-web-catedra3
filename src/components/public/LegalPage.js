import { SITE } from "@/lib/site";

// Plantilla comun para paginas legales: titulo + secciones numeradas
export default function LegalPage({ title, intro, sections }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-4xl font-extrabold">{title}</h1>
      <p className="mt-2 text-sm text-muted">Última actualización: {SITE.updated}</p>
      <p className="mt-4 text-lg">{intro}</p>
      {sections.map((s, i) => (
        <section key={s.h} className="mt-8">
          <h2 className="text-xl font-bold">{i + 1}. {s.h}</h2>
          {s.p.map((p) => <p key={p} className="mt-2 text-muted">{p}</p>)}
          {s.list && <ul className="mt-2 list-disc space-y-1 pl-6 text-muted">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
        </section>
      ))}
    </article>
  );
}
