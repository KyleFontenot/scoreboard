//import adapter from "@sveltejs/adapter-auto";
import adapter from "@sveltejs/adapter-cloudflare";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

const config = {
  preprocess: vitePreprocess(),

  kit: {
    adapter: adapter(),
    alias: {
      $components: "./src/components",
      $utils: "./src/utils",
      $images: "./src/images",
      $lib: "./src/lib",
    },
  },
};

export default config;
