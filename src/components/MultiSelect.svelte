<script lang="ts">
  // import ClearIcon from "$components/Icons/Clear.svelte"
  import { writable, type Writable } from "svelte/store";
  import ClickOutside from "./ClickOutside.svelte";
  import { fade } from "svelte/transition";
  export let style: string | null = null,
    clearbutton: boolean = false,
    possibleValues: any[] | undefined = undefined,
    selectedValues: Writable<any[]>;

  const value = writable("");

  const consideredOptions: Writable<any[]> = writable([]);
  const showOptions: Writable<boolean> = writable(false);
  $: {
    if ($value === "") {
      showOptions.set(false);
    }
  }
  $: {
    console.log($consideredOptions);
  }
  function setFilteredConsiderations(input: string) {
    // For component neutrality, change each.name. .name property is specific to implementation
    // TODO add in case insensitivity
    const filter = possibleValues?.filter((each) =>
      each.name.includes(input)
        ? true
        : $selectedValues.find((d) => d.name.includes(input))
          ? true
          : false,
    );
    if (filter && filter.length === 0) {
      consideredOptions.set([]);
    } else {
      consideredOptions.set(filter);
    }
  }
  function selectConsideration(
    e: Event,
    considerationValue: { id: number; name: string },
  ) {
    selectedValues.update((prev) => {
      prev.push(considerationValue);
      return prev;
    });
    setFilteredConsiderations($value);
    $value = "";
  }
  async function addNewTag(input: string) {
    const addnewtag = await fetch(`/api/tags`, {
      method: "POST",
      body: JSON.stringify({
        name: input,
      }),
    }).then((data) => data.json());
    console.log(addnewtag);
  }
</script>

<ClickOutside
  on:clickoutside={() => {
    showOptions.set(false);
  }}
>
  <div class="whole">
    <input
      type="text"
      class="multiselect {$$restProps.class || ''}"
      bind:value={$value}
      on:focus={() => {
        $showOptions = true;
      }}
      on:input={(e) => {
        $showOptions = true;
        value.set(e?.target?.value);
        setFilteredConsiderations(e?.target?.value);
      }}
      style:style
    />
    {#if clearbutton}
      <button
        aria-details="clear search"
        on:focus={() => {
          showOptions.set(true);
        }}
        on:click={(e) => {
          value.set("");
        }}
        class="clearbutton"
      >
        <!-- <ClearIcon -->
        <!--   width="100%" -->
        <!--   height="100%" -->
        <!--   color="var(--primary)" -->
        <!--   class="clearbutton-icon" -->
        <!-- /> -->
      </button>
    {/if}

    {#if $showOptions}
      <div class="consideredvalues" class:showoptions={$showOptions}>
        <ul>
          {#if $value !== ""}
            <li
              class="consideration"
              on:click={(e) => addNewTag($value)}
              on:keydown={(e) => addNewTag($value)}
            >
              Add in new tag: "{$value}"
            </li>
          {/if}
          {#each $consideredOptions as considered}
            <li
              class="consideration"
              on:click={(e) => selectConsideration(e, considered)}
              on:keydown={(e) => selectConsideration(e, considered)}
            >
              {considered.name}
            </li>
          {/each}
        </ul>
      </div>
    {/if}

    {#if $selectedValues}
      <div class="options">
        {#each $selectedValues as selected}
          <div
            class="selectedtag"
            transition:fade={{ duration: 300 }}
            style={`--tag-color:${selected?.color}`}
            on:click={() => {
              selectedValues.update((prev) =>
                prev.toSpliced(
                  $selectedValues.findIndex((d) => d.name === selected.name),
                  1,
                ),
              );
            }}
            on:keydown={() => {
              selectedValues.update((prev) =>
                prev.toSpliced(
                  $selectedValues.findIndex((d) => d.name === selected.name),
                  1,
                ),
              );
            }}
          >
            <span>
              {selected.name}
              <ClearIcon
                width="14px"
                height="14px"
                style="margin-bottom:-0.15rem;margin-left: 0.3rem;cursor:pointer;"
              />
            </span>
          </div>
        {/each}
      </div>
    {/if}
  </div>
</ClickOutside>

<style lang="scss">
  @import "../styles/variables";
  .whole {
    display: block;
    width: auto;
    height: auto;
    position: relative;
  }
  .multiselect {
    padding: 0.5rem 0.5rem;
    outline: 1px solid var(--primary);
    border-radius: 4px;
    background: white;
    display: inline-block;
    border: 1px solid transparent;
    width: 100%;
    margin-block: 0.3rem;
    font-family: $font1;
    &[disabled] {
      background-color: var(--white-2);
      &::placeholder {
        color: #bbb;
      }
    }
    &::placeholder {
      color: #aaa;
    }
    &.checkbox {
      outline: none;
    }
    &.clearButton {
      padding-right: 2rem;
    }
  }
  .label {
    display: inline;
    color: var(--black);
  }
  .hidden {
    display: none !important;
  }
  .clearbutton {
    display: block;
    position: absolute;
    right: 0.5rem;
    top: 0.85rem;
    height: 1rem;
    width: 2rem;
    background-color: transparent;
    outline: 0;
    border: none;
    cursor: pointer;
  }
  :global(.clearbutton-icon) {
    position: absolute;
    height: 105%;
    right: 0;
    top: 0;
  }
  .options {
    display: block;
    width: 100%;
    /* cursor: pointer; */
    border: 1px solid transparent;
  }
  .consideredvalues {
    position: absolute;
    display: none;
    visibility: hidden;
    left: 0;
    top: 100%;
    border: 1px solid var(--primary);
    width: 100%;
    /* height: 2rem; */
    background-color: var(--white);
    color: var(--black);
    box-shadow: 0 5px 10px -3px #00000088;
    & > ul > li {
      list-style-type: none;
      font-size: 105%;
      padding: 0.6rem;
      margin: 0;
      margin-block: 0.2rem;
      border-bottom: 1px solid blue;
      cursor: pointer;
      position: relative;
      &::after {
        content: "";
        position: absolute;
        width: 100%;
        height: 100%;
        display: block;
        top: 0;
        left: 0;
        opacity: 0;
        transition: opacity 0.2s;
      }
      &:hover::after {
        opacity: 1;
        background-color: #88888833;
      }
      &:last-of-type {
        border-bottom: 1px solid transparent;
      }
    }
  }
  .showoptions {
    display: block;
    visibility: visible;
  }
  .selectedtag {
    background-color: var(--tag-color);
    display: inline-block;
    padding: 0.3rem 0.7rem;
    border-radius: 100vw;
    border: 1px solid transparent;
    position: relative;
    &::after {
      content: "";
      position: absolute;
      width: 100%;
      height: 100%;
      display: block;
      border-radius: 100vw;
      top: 0;
      left: 0;
      opacity: 0.3;
      transition: opacity 0.3s;
      box-shadow: 0 2px 8px 0px var(--tag-color);
    }
    &:hover::after {
      opacity: 1;
    }
    & > span {
      mix-blend-mode: difference;
      font-weight: 500;
      font-size: 105%;
      filter: brightness(150%);
      & > button {
        cursor: pointer;
        background: transparent;
        border: none;
      }
    }
  }
</style>

