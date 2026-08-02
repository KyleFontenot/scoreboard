<script lang="ts">
  export let style: string | null = null,
    label: string | null = null,
    id: string | null = null,
    block: boolean = false,
    inline: boolean = true;
</script>

<div class="field" class:block class:inline style:style>
  {#if label}
    <label for={id} class="label">{label}</label>
  {/if}
  <slot />
</div>

<style lang="scss">
  .field {
    margin-top: 10px;
    margin-bottom: 16px;
    // width: 100%;
    display: inline-block;
    display: flex;
    justify-content: flex-end;
    // align-content: center;
    align-items: center;
    flex-flow: row wrap;
    // flex-flow: row nowrap;
    // align-items: center;
    // justify-content: center;
  }
  // .inline {
  //   display: inline;
  // }
  // .block{
  //   display:block;
  // }
  .inline.block {
    display: inline-block;
  }
  .label {
    margin-right: 0.5rem;
  }
</style>
