import { cloudflare } from "@cloudflare/vite-plugin";
import { ruwuter } from "@mewhhaha/ruwuter/vite";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { defineConfig } from "vite";

const projectRoot = import.meta.dirname;

export default defineConfig({
  server: {
    host: "localhost",
    port: 8787,
    strictPort: true,
  },
  preview: {
    host: "localhost",
    port: 8787,
    strictPort: true,
  },
  build: {
    sourcemap: true,
    rolldownOptions: {
      output: {
        assetFileNames: (asset) =>
          asset.names.some((name) => name.endsWith(".css"))
            ? "assets/styles.css"
            : "assets/[name]-[hash].[ext]",
      },
    },
  },
  environments: {
    client: {
      build: {
        rolldownOptions: {
          input: {
            styles: path.join(projectRoot, "app/assets/tailwind.css"),
          },
        },
      },
    },
  },
  plugins: [
    ruwuter({ appFolder: "./app" }),
    tailwindcss(),
    cloudflare({ types: { includeRuntime: false } }),
  ],
});
