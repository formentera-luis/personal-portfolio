import type { NextConfig } from "next";
const config: NextConfig = {
  eslint: { ignoreDuringBuilds: true },
  outputFileTracingRoot: process.cwd(),
};
export default config;
