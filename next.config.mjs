/** @type {import('next').NextConfig} */
const nextConfig = {
  // Permite servir imagenes SVG locales con next/image
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
