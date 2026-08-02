<script lang="ts">
  import Input from "$components/Input.svelte";
  import { writable, type Writable, type Readable } from "svelte/store";
  import outclick from "svelte-outclick";

  export let external: boolean = false,
    value: string | undefined = undefined,
    fetchFn: () => any,
    clearButton: boolean = false,
    disabled: boolean = false;

  // external is the mode for using an external store for filtering, instead of offering a popover with a list of rsults.
  const results = writable([]);
  const show = writable(false);
  export let inputFilterStore: Writable<any[]> | Readable<any[]> | undefined =
    undefined;

  // let results : any;
  // let timeout;
  // let timer: TimerHandler;
  let inputinterval: ReturnType<typeof setInterval>;
  let intervalvalue: number = 0;
</script>

<div
  class="wrapper"
  on:outclick={() => {
    show.set(false);
  }}
  style="display: flex;justify-content:center;text-align: center;"
>
  <div class="searchbar">
    <Input
      type="text"
      placeholder="Search..."
      {disabled}
      bind:value
      {clearButton}
      style="box-shadow: 0 3px 12px -6px #888;"
      onFocus={() => {
        show.set(true);
      }}
      onInput={(e) => {
        clearInterval(inputinterval);
        intervalvalue = 0;
        inputinterval = setInterval(() => {
          if (intervalvalue >= 400) {
            // Custom callback
            value = e.target.value;
            fetchFn();
            if (inputFilterStore) {
              inputFilterStore.set(e.target.value);
            }
            // dont delete below
            clearInterval(inputinterval);
          } else {
            intervalvalue = intervalvalue + 20;
          }
        }, 20);
      }}
    />
    {#if $show}
      <div class="results">
        {#each $results as result}
          <div
            class="result"
            role="button"
            on:click={() => {
              show.set(false);
            }}
            on:keypress={() => {
              show.set(false);
            }}
          >
            <div></div>
            <!-- {#if result.extension} -->
            <div></div>
            <!-- {/if} -->
          </div>
        {/each}
      </div>
    {/if}
  </div>
</div>

<style lang="scss">
  @import "../styles/variables";
  .searchbar {
    z-index: 200;
    position: relative;
    display: block;
    margin-inline: auto;
    text-align: center;
    // margin-bottom: 1rem;
    margin-block: 1rem;
    min-width: 12rem;
  }
  .results {
    z-index: 201;
    position: relative;
    top: 2.8rem;
    position: absolute;
    box-shadow: 0 6px 15px -3px #00000099;
    border-radius: 8px;
  }
  .result {
    display: flex;
    flex-flow: row nowrap;
    display: grid;
    grid-template-columns: 1fr 4.5rem;
    grid-template-rows: 1fr;
    background-color: white;
    gap: 1rem;
    border-bottom: 1px solid #bbb;
    padding: 0.6rem 0.8rem;
    // border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.15s;
    &:last-of-type {
      border-bottom: 0px solid transparent;
    }
    & > div {
      display: flex;
      align-items: center;
      font-size: 115%;
      font-family: $font1;
      // &.extension {
      //   font-size: 100%;
      //   font-family: $font1;
      // }
    }
    &:hover {
      background-color: #f6f6f6;
    }
  }
  .extension {
    justify-content: center;
    background-color: hsla(var(--primaryhsl), 7%);
    padding: 0.2rem 0.4rem;
    border-radius: 5px;
    text-align: center;
    font-size: 80%;
  }
  .wrapper {
    display: flex;
    flex-flow: row nowrap;
    justify-content: center;
  }
</style>

