import UnregisterForm from "@/components/public/UnregisterForm";

export const metadata = {
  title: "Eliminar mi cuenta",
  description: "Solicita la eliminación de tu cuenta y tus datos de la aplicación RockDex. Conoce qué se elimina y qué información se conserva.",
  alternates: { canonical: "/desregistro" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-4xl font-extrabold">Eliminar mi cuenta</h1>
      <p className="mt-3 text-lg text-muted">Esta página corresponde a la aplicación móvil <strong>RockDex</strong>, desarrollada por el equipo de RockDex (UCN, Antofagasta). Aquí puedes solicitar el desregistro de tu cuenta.</p>

      <section className="mt-8">
        <h2 className="text-2xl font-bold">Cómo solicitar la eliminación</h2>
        <ol className="mt-3 list-decimal space-y-1 pl-6 text-muted">
          <li>Completa el formulario con el correo de tu cuenta.</li>
          <li>Confirma explícitamente que deseas eliminarla.</li>
          <li>Recibirás un correo de confirmación y procesaremos la solicitud en un máximo de 30 días.</li>
        </ol>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-line bg-white p-5">
          <h2 className="text-lg font-bold">Datos que se eliminan</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
            <li>Nombre y correo electrónico.</li>
            <li>Contraseña cifrada.</li>
            <li>Colección personal y logros.</li>
            <li>Imágenes enviadas para reconocimiento.</li>
            <li>Opiniones y calificaciones asociadas a tu cuenta.</li>
          </ul>
        </div>
        <div className="rounded-xl border border-line bg-white p-5">
          <h2 className="text-lg font-bold">Datos que se conservan</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
            <li>Registros técnicos de seguridad, por hasta 90 días, para prevenir fraudes y abusos.</li>
            <li>Estadísticas agregadas y anónimas de uso, sin posibilidad de identificarte.</li>
            <li>Información que la ley nos obligue a retener.</li>
          </ul>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-2xl font-bold">Formulario de solicitud</h2>
        <UnregisterForm />
      </section>
    </div>
  );
}
