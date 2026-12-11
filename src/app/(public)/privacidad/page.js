import LegalPage from "@/components/public/LegalPage";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Política de privacidad",
  description: "Conoce qué datos recopila RockDex, para qué los usamos, cuánto tiempo los conservamos y cuáles son tus derechos.",
  alternates: { canonical: "/privacidad" },
};

const SECTIONS = [
  { h: "Responsable del tratamiento", p: [`RockDex es un proyecto académico desarrollado en la Universidad Católica del Norte, Antofagasta, Chile. Puedes contactarnos en ${SITE.email}.`] },
  { h: "Datos que recopilamos", p: ["Recopilamos únicamente los datos necesarios para operar la aplicación:"], list: ["Datos de cuenta: nombre, correo electrónico y contraseña (almacenada cifrada).", "Imágenes de rocas que envías para su reconocimiento.", "Historial de reconocimientos, colección personal y logros.", "Opiniones y calificaciones que entregas sobre los resultados.", "Identificador de sesión de invitado, en caso de usar la aplicación sin cuenta."] },
  { h: "Finalidad del tratamiento", p: ["Usamos tus datos para identificar rocas, mantener tu colección y tus logros, mejorar la precisión del servicio y responder tus consultas de soporte. No usamos tus datos para publicidad."] },
  { h: "Base de legitimación", p: ["Tratamos tus datos con tu consentimiento, otorgado al crear una cuenta o usar la aplicación, y por la necesidad de prestarte el servicio que solicitas."] },
  { h: "Almacenamiento y seguridad", p: ["Los datos se almacenan en servidores controlados por el proyecto. Aplicamos medidas como el cifrado de contraseñas, autenticación mediante tokens y control de acceso por roles. Ningún sistema es infalible, pero trabajamos para reducir los riesgos."] },
  { h: "Compartición con terceros", p: ["Para reconocer una roca, la imagen puede enviarse a un servicio externo de identificación geológica. No vendemos ni cedemos tus datos personales a terceros con fines comerciales."] },
  { h: "Tus derechos", p: ["Según la legislación chilena aplicable, puedes solicitar acceso, rectificación, supresión y oposición al tratamiento de tus datos. Para ejercerlos escribe a nuestro correo de contacto o usa la página de eliminación de cuenta."] },
  { h: "Plazo de conservación", p: ["Conservamos tus datos mientras tu cuenta esté activa. Al solicitar la eliminación, borramos tus datos personales, salvo la información que debamos conservar por razones legales o de seguridad, según se detalla en la página de desregistro."] },
  { h: "Menores de edad", p: ["La aplicación no está dirigida a menores de 13 años. Los menores de edad deben usarla con el consentimiento de su madre, padre o tutor."] },
  { h: "Cambios a esta política", p: ["Podemos actualizar esta política para reflejar mejoras o cambios legales. Publicaremos la versión vigente en esta página, indicando la fecha de la última actualización."] },
];

export default function Page() {
  return <LegalPage title="Política de privacidad" intro="En RockDex respetamos tu privacidad. Esta política explica cómo tratamos tu información personal." sections={SECTIONS} />;
}
