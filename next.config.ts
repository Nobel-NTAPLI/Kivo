import type { NextConfig } from "next";

const config: NextConfig = {
  async headers() {
    // Le navigateur doit toujours vérifier s'il existe une nouvelle version du service worker.
    return [{ source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache" }] }];
  },
};

export default config;
