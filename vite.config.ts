import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";
import AutoImport from "unplugin-auto-import/vite";
import Components from "unplugin-vue-components/vite";
import tailwindcss from "@tailwindcss/vite";
import VueRouter from "vue-router/vite";
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    VueRouter({
      dts: "src/route-map.d.ts",
    }),
    vue(),
    tailwindcss(),
    vueDevTools(),
    AutoImport({
      dts: true,
      viteOptimizeDeps: true,
      dirs: [
        "./src/lib/**",
        "./src/components/**",
        "./src/stores/**",
        "./src/utils/**",
        "./src/composables/**",
      ],
    }),
    Components({
      dts: true,
      dirs: ["./src/components/**", "./src/layouts/**"],
    }),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
