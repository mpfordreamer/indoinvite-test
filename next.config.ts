import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async rewrites() {
    // Backend domain 'monly-ai.indoinvite.com' appears to be offline or unreachable (ENOTFOUND).
    // Disabling proxy to prevent terminal error spam. The app will gracefully fall back to Offline Mode.
    return [];
    // return [
    //   {
    //     source: "/api/:path*",
    //     destination: "https://monly-ai.indoinvite.com/api/:path*",
    //   },
    //   {
    //     source: "/auth/:path*",
    //     destination: "https://monly-ai.indoinvite.com/auth/:path*",
    //   },
    //   {
    //     source: "/wallets",
    //     destination: "https://monly-ai.indoinvite.com/wallets",
    //   },
    //   {
    //     source: "/tx-categories",
    //     destination: "https://monly-ai.indoinvite.com/tx-categories",
    //   },
    // ];
  },
};

export default nextConfig;
