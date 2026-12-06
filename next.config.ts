import os from "node:os";
import type { NextConfig } from "next";

const localIps: string[] = [];
const nets = os.networkInterfaces();
for (const name of Object.keys(nets)) {
  for (const net of nets[name] || []) {
    if (net.family === "IPv4" && !net.internal) {
      localIps.push(net.address);
    }
  }
}

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    ...localIps,
    "192.168.0.222",
    "192.168.*.*",
    "10.*.*.*",
    "172.16.*.*",
  ],
  cacheComponents: true,
  partialPrefetching: true,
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
