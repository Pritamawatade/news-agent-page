import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  experimental: {
    agentUpgrade: "security",
    useTypeScriptCli: false,
  },
};

export default config;
