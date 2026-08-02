<script lang="ts">
  import type { PageData } from "./$types";
  interface ComponentProps {
    data: PageData;
    restProps: Record<string, unknown>;
  }
  const { data, ...restProps }: ComponentProps = $props();
</script>

<main {...restProps}>
  <h1>Hello</h1>
  <h2>Hello</h2>
  <p class="bg:--cyan">lorem ipsum</p>
</main>

<style>
</style>
