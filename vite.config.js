import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(() => {
  const cmsProxyTarget = process.env.CMS_PROXY_TARGET || "http://127.0.0.1:3456";

  return {
  appType: "mpa",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        site: resolve(__dirname, "index.html"),
        cms: resolve(__dirname, "cms/index.html"),
      },
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            return "vendor";
          }

          return undefined;
        },
      },
    },
  },
  server: {
    host: true,
    port: 5173,
    proxy: {
      "/api/cms": cmsProxyTarget,
      "/cms-uploads": cmsProxyTarget,
    },
  },
  preview: {
    host: true,
    port: 4173,
    proxy: {
      "/api/cms": cmsProxyTarget,
      "/cms-uploads": cmsProxyTarget,
    },
  },
  };
});
