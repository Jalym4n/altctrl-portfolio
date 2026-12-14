import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  optimizeDeps: {
    // Preload dependencies reached only through lazy routes (3D renderer, Black Box page) so opening
    // them does not re-optimize mid-session and load a second copy of React.
    include: [
      "react", "react-dom/client", "react/jsx-runtime", "@react-three/fiber", "@radix-ui/react-tooltip",
      "@radix-ui/react-tabs", "@radix-ui/react-accordion", "@radix-ui/react-checkbox", "@radix-ui/react-label", "@radix-ui/react-slot",
      "react-hook-form", "@hookform/resolvers/zod", "zod", "lenis",
    ],
  },
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
