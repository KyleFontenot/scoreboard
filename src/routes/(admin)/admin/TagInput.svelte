<script lang="ts">
  import { onMount } from 'svelte';
  import allTags from "$lib/allTags"
  import { type Writable } from "svelte/store";
  import MultiSelect from "$components/MultiSelect.svelte"
  export let
    style : string | null = null,
    value: string = '',
    selectedTags: Writable<any[]>;

  onMount(async () => {
    if($allTags.length === 0){
      setTimeout(async () => {
        console.log('fetched tags from api call')
        const {tags} = await fetch('/api/tags').then(d => d.json())
        allTags.set(tags)
      }, 200)
    }
  })
</script>

<p>{$allTags}</p>
<MultiSelect possibleValues={$allTags} bind:value bind:selectedValues={selectedTags} clearbutton/>
