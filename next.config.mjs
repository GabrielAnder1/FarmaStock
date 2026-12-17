/** @type {import('next').NextConfig} */
const nextConfig = {
  // Requerido para que `export const instant = false` funcione
  // en las páginas que hacen fetch dinámico (inventario, movimientos, etc.)
  cacheComponents: true,
};

export default nextConfig;