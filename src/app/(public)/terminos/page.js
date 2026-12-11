import LegalPage from "@/components/public/LegalPage";

export const metadata = {
  title: "Términos y condiciones",
  description: "Condiciones de uso de RockDex: responsabilidades del usuario, usos prohibidos, propiedad intelectual y eliminación de cuenta.",
  alternates: { canonical: "/terminos" },
};

const SECTIONS = [
  { h: "Condiciones de uso", p: ["Al descargar o usar RockDex aceptas estos términos. Si no estás de acuerdo, te pedimos no utilizar la aplicación. El servicio se ofrece con fines educativos e informativos."] },
  { h: "Responsabilidades del usuario", p: ["Eres responsable de:"], list: ["Entregar información veraz al registrarte.", "Mantener la confidencialidad de tu contraseña.", "Las imágenes que subes y de contar con derecho a usarlas.", "El uso que hagas de tu cuenta."] },
  { h: "Usos prohibidos", p: ["Queda prohibido:"], list: ["Subir contenido ilegal, ofensivo o que no corresponda a rocas.", "Intentar acceder sin autorización a cuentas, servidores o datos de otros.", "Automatizar el uso de la aplicación para sobrecargar el servicio.", "Copiar, descompilar o redistribuir el software sin permiso."] },
  { h: "Propiedad intelectual", p: ["El diseño, código, marca y contenidos de RockDex pertenecen a sus autores. Conservas los derechos sobre tus fotografías, pero nos otorgas una licencia limitada para procesarlas con el fin de prestar el servicio."] },
  { h: "Eliminación de cuenta", p: ["Puedes solicitar la eliminación de tu cuenta en cualquier momento desde la página de desregistro. También podemos suspender cuentas que incumplan estos términos."] },
  { h: "Limitación de responsabilidad", p: ["La identificación de rocas es una estimación automática y puede contener errores. No garantizamos su exactitud ni su idoneidad para decisiones comerciales, científicas o de seguridad. El servicio se entrega tal como está, sin garantías de disponibilidad continua."] },
  { h: "Modificaciones del servicio", p: ["Podemos modificar, suspender o descontinuar funciones de la aplicación, o actualizar estos términos. Los cambios relevantes se publicarán en esta página y el uso continuado implica su aceptación."] },
];

export default function Page() {
  return <LegalPage title="Términos y condiciones" intro="Estas condiciones regulan el uso de la aplicación móvil RockDex y de este sitio web." sections={SECTIONS} />;
}
