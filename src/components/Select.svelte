<script lang="ts">
	interface SelectProps {
		name: string;
		id?: string;
		label?: string;
		options?: string[];
		onChange?: (e: Event) => void;
		style?: string;
		blankDefault?: boolean;
	}

	export let label: string | null = null,
		name: string | null = null,
		id: string | null = null,
		blankDefault: boolean = false,
		options: any[] | null = null,
		onChange: any = null,
		value: string | null = null;
</script>

<select {name} {id} class="select" bind:value on:change={onChange}>
	{#if blankDefault}
		<option value="">---</option>
	{/if}
	{#if options}
		{#each options as option}
			<option value={option}>{option}</option>
		{/each}
	{/if}
	<slot />
</select>

<style lang="scss">
	@import '../styles/variables';

	.select {
		background-color: white;
		padding: 6px 12px;
		// border:none;
		border-color: $primary;
		// outline: 1px solid $primary;
		// border-radius: 9px;
		border-radius: 6px;
		min-width: 12rem;
		// width: calc(100% - 8rem);
		z-index: 29;
		float: right;
		position: relative;
		margin-top: 0.2rem;
		margin-bottom: 0.4rem;
		margin-inline: 0.4rem;
		height: 2.2rem;
		&::after {
			content: '';
			position: relative;
			width: 30rem;
			height: 30rem;
			display: block;
			top: 0;
			right: 0;
			background-color: red;
			border-bottom: 8px solid purple;
			border-right: 8px solid purple;
			border-top: 8px solid transparent;
			border-left: 8px solid transparent;
			z-index: 100;
		}
	}
</style>
