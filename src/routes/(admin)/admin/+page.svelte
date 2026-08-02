<script lang="ts">
  import Flex from "$components/Flex.svelte";
  import Meta from "$components/MetaTags.svelte";
</script>

<Meta slug={`Admin`} description="Admin panel for editing content"></Meta>

<main>
  <h1>Admin Panel</h1>
  <Flex wrap={false} justify="space-around" style="margin-bottom: 3rem;">
    <a href="/admin/g" aria-label="selection" class="selection"> </a>
  </Flex>
  <!-- <div> -->
  <!---->
  <!-- </div> -->
</main>

<style lang="scss">
  main {
    max-width: 120rem;
  }
  .section {
    margin-bottom: 3rem;
    border: 1px solid var(--black);
    padding: 1.7rem;
    border-radius: 9px;
  }
  .selection {
    padding: 0.7rem 1rem;
    border-radius: 8px;
    border: 1px solid var(--black);
    font-size: 1.2rem;
    font-weight: 500;
  }
</style>
