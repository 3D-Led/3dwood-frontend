import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
 async headers() {
    return [
      {
        source: "/(.*)", // Aplica em todas as rotas
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY", // Impede que o site seja carregado em iframes
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff", // Evita que o navegador "adivinhe" o tipo de conteúdo
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin", // Protege a privacidade
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()", // Bloqueia acesso a permissões sensíveis
          },
        ],
      },
    ];
  },
};


export default nextConfig;

