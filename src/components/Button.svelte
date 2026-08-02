<script lang="ts">
	type buttonTypes = 'button' | 'input' | 'link' | 'submit';
	type colorTypes = 'white' | 'black' | 'primary' | 'secondary' | 'grey';
	interface Props {
		text: string;
		type: buttonTypes;
		href: string | null;
		outlined: boolean;
		color: colorTypes;
		style: string | null;
		leftArrow: boolean | null;
		className: string | null;
		onClick: null | (() => void);
		download: string | true | null;
		minimal: boolean;
		show: boolean;
		formaction: string | undefined;
		preloadLinkData: 'hover' | 'tap' | 'off';
		rest: Record<string, unknown>;
	}
	const {
		text,
		type,
		href,
		outlined,
		color,
		style,
		leftArrow,
		className,
		onClick,
		download,
		minimal,
		show,
		formaction,
		preloadLinkData,
		rest
	}: Props = $props();
</script>

{#if type === 'link'}
	<a
		{href}
		class={`button ${className ? ' ' + className : ''}`}
		class:hidden={!show}
		class:outlined
		class:white={color === 'white'}
		class:primary={color === 'primary'}
		class:secondary={color === 'secondary'}
		class:black={color === 'black'}
		class:grey={color === 'grey'}
		class:buttonLeftarrow={leftArrow}
		class:minimal
		{download}
		data-sveltekit-preload-data={preloadLinkData}
		onclick={onClick}
		onkeydown={onClick}
		{style}
		{...rest}
	>
		{text}
	</a>
{:else if type === 'submit' || type === 'input'}
	<input
		type="submit"
		class="button"
		class:outlined
		class:hidden={!show}
		class:white={color === 'white'}
		class:primary={color === 'primary'}
		class:secondary={color === 'secondary'}
		class:black={color === 'black'}
		class:grey={color === 'grey'}
		class:buttonLeftarrow={leftArrow}
		class:[className]={className}
		class:minimal
		{formaction}
		value={text}
		onclick={onClick}
		onkeydown={onClick}
		{style}
	/>
{:else}
	<button
		class="button"
		class:outlined
		class:hidden={!show}
		class:white={color === 'white'}
		class:primary={color === 'primary'}
		class:secondary={color === 'secondary'}
		class:black={color === 'black'}
		class:buttonLeftarrow={leftArrow}
		class:[className]={className}
		class:minimal
		{formaction}
		onclick={onClick}
		onkeydown={onClick}
		{style}
	>
		{text}
	</button>
{/if}

<style lang="scss">
	.primary {
		--color: var(--primary);
	}
	.secondary {
		--color: var(--secondary);
		color: var(--black);
	}
	.black {
		--color: var(--black);
	}
	.grey {
		--color: #888888;
	}
	.button {
		background-color: var(--color);
		color: var(--white);
		padding: 0.6rem 0.9rem 0.4rem;
		position: relative;
		display: inline;
		height: auto;
		width: auto;
		min-width: auto;
		border: none;
		border-radius: var(--border-radius, 8px);
		font-family: var(--font-family-2, 'Inter');
		font-size: 100%;
		font-size: 0.85rem;
		margin: 0.2rem 0.5rem;
		letter-spacing: 0.2px;
		border-color: var(--color);
		border-width: 0;
		border-style: solid;
		box-shadow: 0 1px 5px -2px var(--color);
		cursor: pointer;
		transition: all 0.2s;
		&::after {
			content: '';
			position: absolute;
			width: 100%;
			height: 100%;
			display: block;
			top: 0;
			left: 0;
			border-radius: var(--border-radius, 8px);
			box-shadow: 0 3px 10px -1px var(--color);
			opacity: 0.3;
			transition: opacity 0.2s;
		}
		&:hover,
		&:focus-visible {
			transform: translate3d(0, -3px, 0);
			&::after {
				opacity: 1;
			}
		}
		&:focus-visible {
			outline: 2px solid #777;
		}
	}
	.outlined {
		border-width: 1px;
		border-style: solid;
		border-color: var(--color);
		background-color: transparent;
		color: var(--color);
	}
	.minimal {
		/* background-color: #eeeeee66; */
		background-color: var(--white);
		border: 1px solid #aaaaaaaa;
		color: var(--black);
	}
	.hidden {
		display: none;
	}
</style>
