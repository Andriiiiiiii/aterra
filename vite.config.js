import { resolve } from "node:path";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    appType: "mpa",
    plugins: [react()],
    define: {
      "process.env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY": JSON.stringify(
        env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY || "",
      ),
    },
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
        "/api/cms": "http://127.0.0.1:3456",
        "/cms-uploads": "http://127.0.0.1:3456",
      },
    },
    preview: {
      host: true,
      port: 4173,
      proxy: {
        "/api/cms": "http://127.0.0.1:3456",
        "/cms-uploads": "http://127.0.0.1:3456",
      },
    },
  };
});
