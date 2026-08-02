import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import { FontaineTransform } from "fontaine";
import browserslist from "browserslist";
import { browserslistToTargets } from "lightningcss";

const fontaineFont1Options = {
	fallbacks: [
		"BlinkMacSystemFont",
		"Segoe UI",
		"Helvetica Neue",
		"Arial",
		"Noto Sans",
	],
	resolvePath: (id: string) => `file://./static/fonts/${id}`,
};

// Browser targets — driven by the `browserslist` field in package.json.
// Update that list (not this file) to change support coverage.
//
// JS:  esbuild lowers modern syntax to the build.target list below.
//      Missing API polyfills (structuredClone, Array.at, Object.hasOwn,
//      etc.) are NOT added automatically — import them on demand from
//      a package like `core-js` if your code uses them, e.g.:
//        import "core-js/actual/structured-clone";
// CSS: Lightning CSS lowers `color-mix()`, `:has()`, `oklch()`, nesting,
//      container queries, etc. for the same target set, plus vendor
//      prefixes. The runtime color-mix polyfill in $lib/polyfills/ stays
//      as a safety net for inline/dynamic styles.
//
// `@vitejs/plugin-legacy` was evaluated and dropped: it depends on Vite
// internals that rolldown-vite has not yet implemented (PluginContext.
// emitFile with type 'prebuilt-chunk'). Revisit when rolldown-vite ships
// that API or when SvelteKit pins to stable Vite 8+.
const browsers = browserslist();

export default defineConfig({
	plugins: [sveltekit(), FontaineTransform.vite(fontaineFont1Options)],
	build: {
		target: ["chrome87", "firefox78", "safari14", "edge88"],
		cssMinify: "lightningcss",
	},
	css: {
		lightningcss: {
			targets: browserslistToTargets(browsers),
		},
	},
});
