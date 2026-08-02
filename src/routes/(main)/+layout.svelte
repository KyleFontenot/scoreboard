<script lang="ts">
  import "@fontsource-variable/inter";
  import "../../styles/fonts.css";
  import "../../styles/builtin/global.css";
  import "../../styles/custom.css";
  import Header from "$components/Header.svelte";
  import type { LayoutProps } from "./$types";
  import MetaTags from "$components/MetaTags.svelte";
  // import { deepMerge } from "svelte-meta-tags";
  import { page } from "$app/state";
  import deepMerge from "$lib/utils/deepMerge";

  // Dark-mode init runs synchronously via inline script in app.html to
  // prevent FOUC. See $lib/darkmode.ts for the toggle helper.

  const { data, children }: LayoutProps = $props();

  let metaTags = $derived(deepMerge(data.meta, page.data.pageMetaTags));
</script>

<MetaTags {...metaTags} />

<Header />
{@render children?.()}
