import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import prerender from "@prerenderer/rollup-plugin";
import puppeteerRenderer from "@prerenderer/renderer-puppeteer";
import { injectMetaTags } from "./prerender-meta.js";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    minify: "terser",
    sourcemap: false,
    chunkSizeWarningLimit: 600, // Increase warning limit to 600kb
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor libraries
          react: ["react", "react-dom", "react-router-dom"],
          framer: ["motion/react"],
          email: ["@emailjs/browser"],
          recaptcha: ["react-google-recaptcha-v3"],

        },
        entryFileNames: "js/[name]-[hash].js",
        chunkFileNames: "js/[name]-[hash].js",
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split(".");
          const ext = info[info.length - 1];
          if (/png|jpe?g|gif|svg|webp/.test(ext)) {
            return `images/[name]-[hash][extname]`;
          } else if (/woff|woff2|eot|ttf|otf/.test(ext)) {
            return `fonts/[name]-[hash][extname]`;
          } else {
            return `css/[name]-[hash][extname]`;
          }
        },
      },
      plugins: [
        prerender({
          routes: [
            "/",
            "/residence",
            "/amenities",
            "/layouts",
            "/contact",
            "/privacy-policy",
            "/terms-and-conditions",
          ],
          renderer: new puppeteerRenderer({
            renderAfterTime: 1000, // Wait 1 second for React to render
          }),
          postProcess(renderedRoute) {
            // Inject SEO meta tags
            renderedRoute.html = injectMetaTags(
              renderedRoute.html,
              renderedRoute.route,
            );
            // Minify HTML
            renderedRoute.html = renderedRoute.html
              .replace(/>\s+</g, "><")
              .trim();
          },
        }),
      ],
    },
  },
});
