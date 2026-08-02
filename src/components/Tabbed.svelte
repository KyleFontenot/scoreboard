<script lang="ts">
  import { onMount } from "svelte";
  import { writable, type Writable } from "svelte/store";

  export let style: string | null = null,
    tabs: string[];
  let selectedTabIndex: Writable<number> = writable(0);

  let tabrow;
  let tabbody;
  let maxindex;

  onMount(() => {
    maxindex = tabbody.children[0].length;
  });
  $: {
    if (tabbody) {
      Array.from(tabbody.children[0].children).forEach((each, i) => {
        if ($selectedTabIndex === i) {
          each.classList?.add("tabshown");
        } else {
          each.classList?.remove("tabshown");
        }
      });
    }
  }
</script>

<div class="whole" style:style>
  <div bind:this={tabrow} class="tabrow">
    {#each tabs as tab, i}
      <div
        class="tab"
        class:tabactive={$selectedTabIndex === i}
        on:click={() => {
          selectedTabIndex.set(i);
        }}
        on:keydown={() => {
          selectedTabIndex.set(i);
        }}
      >
        {tab}
      </div>
    {/each}
  </div>
  ~
  <div bind:this={tabbody} class="tabbody">
    <slot />
  </div>
</div>

<style lang="scss">
  .whole {
    /* border: 1px solid red; */
    position: relative;
  }
  .tabrow {
    display: flex;
    flex-flow: row nowrap;
    gap: 2rem;
    font-size: 110%;
    /* padding-inline: 0.4rem; */
    /* height: 2rem; */
    flex-flow: row nowrap;
    justify-content: center;
  }
  .tab {
    background-color: #cccccc22;
    cursor: pointer;
    vertical-align: middle;
    display: grid;
    place-items: center;
    padding: 1rem;
    border-top-left-radius: 5px;
    border-top-right-radius: 5px;
    border-bottom: 4px solid transparent;
    transition: border-bottom 0.2s;
  }
  .tabbody {
    position: relative;
    /* top: 4rem; */
    width: 100%;
    padding: 1rem 1.5rem;
    margin-inline: auto;
    min-height: 10rem;
    background: radial-gradient(circle 30rem at 50% 0, #ffffff11, transparent);
    & > :global(astro-slot) > :global(*) {
      width: 100%;
      visibility: hidden;
      position: absolute;
      top: 0;
      left: 0;
      margin: 1.5rem auto;
    }
  }
  :global(.tabshown) {
    visibility: visible !important;
    /* border: 3px solid yellow; */
    /* margin-top: 3rem; */
  }
  .tabactive {
    border-bottom: 4px solid var(--black);
  }
</style>
