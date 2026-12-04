import { defineConfig } from "vite-plus";

// TODO: Configure Vite+ for the Cloudflare Images package
export default defineConfig({
  pack: {
    dts: {
      // tsgo: true,
      tsgo: {},
    },
    exports: true,
  },
});
