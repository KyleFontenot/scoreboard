<script lang="ts">
  export let style: string | null = null,
    distance: string = "5px";
</script>

<div class={`card`} style={`--distance:${distance};${style}`}>
  <slot name="title" />
  <slot />
</div>

<style>
  :root {
    --radius: 10px;
  }
  .card {
    margin: 0.6rem;
    display: inline-block;
    position: relative;
    overflow: visible;
    background-color: var(--white-2);
    box-shadow: 0px calc(var(--distance) * 0.5) calc(var(--distance) * 2)
      calc(var(--distance) * -1) #000;
    margin-bottom: calc(var(--distance) * 1.6);
    padding: 1.5rem;
  }
  .card,
  .background {
    border-radius: var(--radius);
  }
  .background {
    background-color: var(--white);
    margin: 1px;
    width: calc(100% - 2px);
    height: calc(100% - 2px);
    padding: 1rem 1rem 2rem 1rem;
    position: relative;
  }
</style>
