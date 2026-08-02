<script lang="ts">
  // import "virtual:cssengine.css";
  import { MetaTags, deepMerge } from "svelte-meta-tags";
  import type { LayoutProps } from "./$types";
  import { page } from "$app/state";
  import { onMount } from "svelte";

  const { data, children }: LayoutProps = $props();

  let metaTags = data.meta;
  $effect(() => {
    if (
      typeof page.data.meta !== "object" &&
      typeof page.data.meta !== "undefined"
    ) {
      console.error("Page meta must be an object (of type MetaTagProps)");
    }
    if (page) {
    }
    const merged = deepMerge(data.meta, Object.freeze(page.data.meta));
    return merged;
  });

  onMount(async () => {
    if (window.CSS?.supports?.("color", "color-mix(in oklch, red, blue)")) {
      return;
    }
    const { default: colorMixPolyfill } = await import(
      "$lib/polyfills/color-mix"
    );
    colorMixPolyfill();
  });
</script>

<MetaTags {...metaTags} />
{@render children?.()}
