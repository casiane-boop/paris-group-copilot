import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Decisão da Casiane (Módulo 3): a página mudou para /projects; links antigos continuam funcionando.
  async redirects() {
    return [
      { source: "/projetos", destination: "/projects", permanent: true },
      { source: "/projetos/:id", destination: "/projects/:id", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
