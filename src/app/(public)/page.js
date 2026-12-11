import Image from "next/image";
import StoreButtons from "@/components/public/StoreButtons";
import { SITE } from "@/lib/site";

export const metadata = {
  title: { absolute: "RockDex | Identifica rocas con la cámara de tu celular" },
  description: SITE.description,
  alternates: { canonical: "/" },
};

const FEATURES = [
  { t: "Reconocimiento por foto", d: "Toma una fotografía y obtén el nombre, la clasificación y los datos de la roca en segundos." },
  { t: "Catálogo geológico", d: "Explora rocas ígneas, sedimentarias y metamórficas con su composición, textura y formación." },
  { t: "Tu colección personal", d: "Guarda cada hallazgo y construye tu propia colección de rocas descubiertas." },
  { t: "Logros y progreso", d: "Desbloquea insignias a medida que reconoces más rocas distintas." },
  { t: "Modo invitado", d: "Prueba la aplicación sin registrarte y migra tus hallazgos cuando crees tu cuenta." },
  { t: "Tu opinión cuenta", d: "Califica cada reconocimiento para ayudarnos a mejorar la precisión." },
];

const SCREENS = [
  { src: "/screens/screen-1.svg", alt: "Pantalla de inicio de la aplicación RockDex" },
  { src: "/screens/screen-2.svg", alt: "Catálogo de rocas con filtros por clasificación" },
  { src: "/screens/screen-3.svg", alt: "Resultado de un reconocimiento de roca" },
  { src: "/screens/screen-4.svg", alt: "Colección personal y logros del usuario" },
];

const FAQ = [
  { q: "¿RockDex es gratuita?", a: "Sí. Puedes usar la aplicación sin costo, ya sea como invitado o con una cuenta registrada." },
  { q: "¿Necesito crear una cuenta?", a: "No es obligatorio. Como invitado puedes realizar hasta 10 reconocimientos; luego puedes registrarte y conservar tu historial." },
  { q: "¿Qué tan precisa es la identificación?", a: "El resultado es una sugerencia basada en la imagen. La precisión mejora con fotos nítidas, bien iluminadas y con la roca centrada." },
  { q: "¿Qué datos guarda la aplicación?", a: "Guardamos los datos de tu cuenta y tus reconocimientos. El detalle completo está en nuestra política de privacidad." },
  { q: "¿Cómo elimino mi cuenta?", a: "Desde la página de eliminación de cuenta puedes solicitar el desregistro indicando tu correo y confirmando la solicitud." },
  { q: "¿En qué dispositivos funciona?", a: "RockDex está pensada para Android e iOS. Las tiendas oficiales se habilitarán próximamente." },
];

export default function Home() {
  return (
    <>
      <section id="inicio" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-malachite-dark">Geología en tu bolsillo</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight md:text-5xl">Identifica cualquier roca con una fotografía</h1>
          <p className="mt-4 text-lg text-muted">{SITE.description}</p>
          <div id="descargar" className="mt-8 scroll-mt-24"><StoreButtons /></div>
        </div>
        <Image src="/screens/screen-1.svg" alt="Vista de la aplicación RockDex en un teléfono" width={300} height={600} priority className="mx-auto h-auto w-56 drop-shadow-xl md:w-72" />
      </section>

      <section id="caracteristicas" className="scroll-mt-16 bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-extrabold">Todo lo que necesitas para explorar rocas</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <li key={f.t} className="rounded-xl border border-line bg-quartz p-5">
                <h3 className="text-lg font-bold">{f.t}</h3>
                <p className="mt-2 text-muted">{f.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="capturas" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-14">
        <h2 className="text-3xl font-extrabold">Así se ve la aplicación</h2>
        <ul className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {SCREENS.map((s) => (
            <li key={s.src}>
              <Image src={s.src} alt={s.alt} width={300} height={600} loading="lazy" className="h-auto w-full rounded-xl border border-line bg-white" />
            </li>
          ))}
        </ul>
      </section>

      <section id="faq" className="scroll-mt-16 bg-white py-14">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-extrabold">Preguntas frecuentes</h2>
          <div className="mt-6 space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} className="rounded-xl border border-line bg-quartz p-4">
                <summary className="cursor-pointer font-semibold">{f.q}</summary>
                <p className="mt-2 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-malachite py-12 text-center text-white">
        <h2 className="text-3xl font-extrabold">Empieza tu colección hoy</h2>
        <p className="mx-auto mt-2 max-w-xl px-4">Descarga RockDex y descubre qué roca tienes en la mano.</p>
        <div className="mt-6 flex justify-center px-4"><a href="#descargar" className="btn bg-white text-basalt hover:bg-quartz">Ver opciones de descarga</a></div>
      </section>
    </>
  );
}
