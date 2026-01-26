import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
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
          framer: ["framer-motion"],
          email: ["@emailjs/browser"],
          recaptcha: ["react-google-recaptcha-v3"],
          // Component chunks for better loading
          common: [
            "./src/components/common/NavigationGrid.jsx",
            "./src/components/layout/header.jsx",
            "./src/components/layout/footer.jsx",
          ],
          pages: [
            "./src/pages/Home/Home.jsx",
            "./src/pages/Residence/Residence.jsx",
            "./src/pages/Amenities/Amenities.jsx",
            "./src/pages/Layouts/Layouts.jsx",
          ],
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
    },
  },
});
