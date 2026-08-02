<script>
	import { fly } from 'svelte/transition?client';
	export let url = '';
	const pageTransitionDuration = 200;
</script>

<div class="transition-outer">
	{#key url}
		<div
			in:fly={{ x: 100, duration: pageTransitionDuration, delay: pageTransitionDuration }}
			out:fly={{ x: -50, duration: pageTransitionDuration, delay: pageTransitionDuration / 2 }}
			class={`transition-inner ${$$restProps.class}` }
		>
			<slot />
		</div>
	{/key}
</div>

<style>
	.transition-outer {
		display: grid;
		grid-template-columns: 1fr;
	}
	.transition-inner {
		grid-row: 1;
		grid-column: 1;
	}
</style>
