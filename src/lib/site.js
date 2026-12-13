// Datos generales del sitio. >>> TUS DATOS: ajusta correo y URL final
export const SITE = {
  name: "RockDex",
  tagline: "Identifica rocas con la cámara de tu celular",
  description:
    "RockDex es la aplicación móvil que reconoce rocas a partir de una fotografía y te ayuda a armar tu propia colección geológica.",
  // Orden: variable propia, dominio de produccion de Vercel, local
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  email: "soporte@rockdex.example",
  updated: "8 de diciembre de 2026",
};
