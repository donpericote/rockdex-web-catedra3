import SupportForm from "@/components/public/SupportForm";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Soporte",
  description: "¿Necesitas ayuda con RockDex? Revisa las preguntas frecuentes o escríbenos desde el formulario de contacto.",
  alternates: { canonical: "/soporte" },
};

const FAQ = [
  { q: "El reconocimiento no identifica mi roca", a: "Toma la foto con buena luz, sin sombras y con la roca centrada. Evita fondos muy cargados." },
  { q: "Llegué al límite de reconocimientos como invitado", a: "Crea una cuenta gratuita: tus hallazgos como invitado se migrarán automáticamente." },
  { q: "Olvidé mi contraseña", a: "Escríbenos desde el formulario indicando el correo de tu cuenta y te ayudaremos a recuperarla." },
  { q: "No veo mis logros", a: "Los logros se desbloquean automáticamente al cumplir los requisitos. Cierra sesión y vuelve a ingresar para actualizarlos." },
  { q: "¿Cómo elimino mi cuenta?", a: "Usa la página de eliminación de cuenta, donde se explica el proceso y qué datos se borran." },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-4xl font-extrabold">Soporte</h1>
      <p className="mt-3 text-lg text-muted">Estamos para ayudarte con cualquier problema o consulta sobre RockDex.</p>

      <section className="mt-8 rounded-xl border border-line bg-white p-5">
        <h2 className="text-xl font-bold">Contacto</h2>
        <ul className="mt-2 space-y-1 text-muted">
          <li>Correo: <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
          <li>Horario de atención: lunes a viernes, 9:00 a 18:00 (hora de Chile)</li>
          <li>Ubicación: Antofagasta, Chile</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold">Preguntas frecuentes</h2>
        <div className="mt-4 space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="rounded-xl border border-line bg-white p-4">
              <summary className="cursor-pointer font-semibold">{f.q}</summary>
              <p className="mt-2 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-2xl font-bold">Escríbenos</h2>
        <SupportForm />
      </section>
    </div>
  );
}
