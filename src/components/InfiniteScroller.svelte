<script lang="ts">
  import { onMount } from "svelte";
  interface Props {
    style: string;
    fn: () => any;
  }

  const { style = $bindable(""), fn, children } = $props();

  let watchEl: Element;
  let watcher: IntersectionObserver;
  let on = false;

  onMount(() => {
    watcher = new IntersectionObserver(fn);
  });

  $effect(() => {
    if (watchEl && !on) {
      setTimeout(watcher.observe(watchEl), 300);
      on = true;
    }
  });
</script>

<div class="infscroller" style:style>
  {@render children?.()}
  <div class="observer" bind:this={watchEl}></div>
</div>

<style lang="scss">
  .infscroller {
    margin-inline: auto;
    width: 100%;
    min-height: minmax(90vh, 50rem);
  }
  .infscroller,
  .observer {
    position: relative;
  }
  .observer {
    bottom: 0;
    left: 0;
    height: 10vh;
  }
</style>
