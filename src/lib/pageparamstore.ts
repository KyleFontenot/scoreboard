import { writable } from 'svelte/store';
import { onMount } from "svelte";

export default function paramStore(initial: any, key: string) {
  const pageParamStore = writable(initial);
  const {subscribe, set, update} = pageParamStore
  
  onMount(() => {
    pageParamStore.subscribe((input) => {
      const url = new URL(window.location.toString());
      if(typeof input === 'object'){
        url.searchParams.set(key, JSON.stringify(input))
      }
      url.searchParams.set(key, input.toString())
      history.replaceState({}, '', url);
    })
  })

  return {
    subscribe,
    set, 
    update,
  };
}

