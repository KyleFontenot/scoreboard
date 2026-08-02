<script lang="ts">
	import { writable } from 'svelte/store';
	export let open = writable(false);

	interface DropdownProps {
		style?: any;
		last?: boolean;
		header: string;
		onClick?: () => void;
		child?: JSX.Element;
		children?: JSX.Element;
	}

	// export let open = false;
	// const [open, setOpen] = createSignal(false);
	// let dropdownRef;
	// let arrowRef;

	export let style: string | null = '',
		header: string = '';
</script>

<div class="container">
	<button
		tab-index="0"
		aria-label="Dropdown toggle"
		class="header"
		{style}
		on:click={() => {
			$open = !$open;
		}}
	>
		{header}
		<span class="arrow" class:arrowopen={$open} />
	</button>
	<div class="faqdropdown" class:dropdownopen={$open}>
		<slot />
	</div>
</div>

<style lang="scss">
	.container {
		transition: background-color 0.2s;
		/* margin-inline: auto; */
		border-left: 3px solid hsl(var(--color1hsl));
		border-right: 3px solid hsl(var(--color1hsl));
		background-color: white;
		&:hover {
			background-color: #fcfcfc;
		}
	}
	.header {
		background-color: transparent;
		font-size: 1.4rem;
		width: 100%;
		color: #555;
		cursor: pointer;
		border-top: 1px solid #e6e6e6;
		border-bottom: 1px solid #e6e6e6;
		border-right: 0;
		border-left: 0;
		margin-bottom: 0;
		text-align: left;
		padding: 25px 20px 15px 30px;
		font-family: 'Hind Madurai';
		transition: background-color 0.2s, color 0.2s;
	}
	.faqdropdown {
		position: relative;
		max-height: 0;
		visibility: hidden;
		display: none;
		opacity: 0;
		/* padding: 2rem 2rem 2rem 3rem; */
		padding-left: 5%;
		padding-right: 3%;
		font-size: 1rem;
		background-color: #f9f9f9;
		transition: opacity 0.4s;
	}
	.dropdownopen {
		opacity: 1;
		display: block;
		max-height: 100%;
		visibility: visible;
		padding-top: 1.5rem;
		padding-bottom: 2rem;
	}
	.arrow {
		display: inline-block;
		width: 10px;
		height: 10px;
		border-bottom: 3px solid #666;
		border-right: 3px solid #666;
		transform: rotate(45deg) translate3d(0, -3px, 0);
		position: relative;
		left: 0.6rem;
		transition: transform 0.3s;
		transform-origin: 50% 50%;
	}
	.arrowopen {
		/* transform: rotate(-135deg); */
		transform: rotate(-135deg) translate3d(0, 1px, 0);
	}
</style>
