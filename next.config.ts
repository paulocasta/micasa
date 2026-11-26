import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // `next dev` bloquea sus assets a orígenes que no sean localhost: al abrir la app
  // por 127.0.0.1 o por IP de la red (ej. desde el celular) React no hidrata y los
  // botones no responden.
  allowedDevOrigins: ["127.0.0.1", "192.168.*.*", "10.*.*.*"],
  serverExternalPackages: ["better-sqlite3", "@prisma/adapter-better-sqlite3"],
};

export default nextConfig;
