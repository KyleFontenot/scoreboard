<script lang="ts">
  type FlowType = "";
  export let style: string | null = null,
    direction: "column" | "row" = "row",
    wrap: boolean = true,
    childMinWidth: string | null = null,
    childMaxWidth: string | null = null,
    gap: string | null = null,
    padding: string | null = null,
    justify: string | null = null;
</script>

<div
  class="grid"
  class:column={direction === "column"}
  class:row={direction === "row"}
  class:wrap
  style={`${childMinWidth && "--flexbox-childminwidth:" + childMinWidth + ";"}${
    childMaxWidth && "--flexbox-childmaxwidth:" + childMaxWidth + ";"
  }${gap ? "--flexbox-gap:" + gap + ";" : ""}${
    padding ? "--flexbox-padding:" + padding + ";" : ""
  }${justify ? "--flexbox-justify:" + justify + ";" : ""}${style}`}
>
  <slot />
</div>

<style lang="scss">
  .grid {
    display: grid;
    grid-template-columns: repeat(
      auto-fit,
      minmax(var(--flexbox-childminwidth), var(--flexbox-childmaxwidth))
    );
    gap: var(--flexbox-gap);
    flex-grow: var(--flexbox-flexgrow);
    padding: var(--flexbox-padding);
    justify-content: var(--flexbox-justify);
    & > :global(*) {
      max-width: var(--flexbox-childmaxwidth);
    }
  }
</style>
