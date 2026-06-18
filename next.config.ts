import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // As fotos já foram pré-otimizadas para WebP (scripts/process-images.mjs),
    // então servimos direto, sem o otimizador em tempo de execução do Next.
    // Mais confiável no dev e funciona em qualquer hospedagem (Vercel ou estática).
    unoptimized: true,
  },
};

export default nextConfig;
