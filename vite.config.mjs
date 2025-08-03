import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import tagger from "@dhiwise/component-tagger";

// https://vitejs.dev/config/
export default defineConfig({
  // This changes the out put dir from dist to build
  // comment this out if that isn't relevant for your project
  build: {
    outDir: "build",
    chunkSizeWarningLimit: 2000,
  },
  plugins: [tsconfigPaths(), react(), tagger()],
  server: {
    port: "3000",
    host: "0.0.0.0",
    strictPort: false,
    allowedHosts: [".amazonaws.com", ".builtwithrocket.new", "3000-iewwl4xvqxvs8xuow1ul9-c6892940.manusvm.computer", "3000-iduoy8rvvglg5nhbitcb6-c6892940.manusvm.computer", "3000-iq3vvvlzh1n0ung3xolqp-ffb79277.manusvm.computer"]
  }
});