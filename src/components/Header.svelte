<script lang="ts">
	import { page } from '$app/state';
	import { fade } from 'svelte/transition';

	// import {toggleDarkMode} from "$lib/darkmode"
	// export let
	//   style : string | null = null;

	class NavLink {
		name: string;
		url: string;
		header: boolean;
		constructor(name: string, url: string, header: boolean) {
			this.name = name;
			this.url = url;
			this.header = header;
		}
	}
	export const navlinks = [
		new NavLink('About', '/about', true),
		new NavLink('Contact', '/contact', true)
	];
	let mobiledialog: HTMLDialogElement;
</script>

<header>
	<!-- <button on:click={() => {
    toggleDarkMode()
  }} class="darkmodetoggle">Dark</button> -->

	<a
		href="/"
		class="logodiv"
		on:click={() => mobiledialog.close()}
		on:keydown={() => mobiledialog.close()}
	>
		<!-- <img src="/logo.svg" alt="#" style="height: 180px" /> -->
	</a>

	<ul class="desktop">
		{#each navlinks as link}
			{#if link.header}
				<li transition:fade>
					<a class="link" class:active={page.url.pathname.startsWith(link.url)} href={link.url}
						>{link.name}</a
					>
				</li>
			{/if}
		{/each}
	</ul>

	<button
		id="mobilenavbutton"
		aria-label="Menu"
		on:click={() => {
			mobiledialog.open ? mobiledialog.close() : mobiledialog.show();
		}}
		on:keydown={() => {
			mobiledialog.open ? mobiledialog.close() : mobiledialog.show();
		}}
	></button>
	<dialog id="mobiledialog" bind:this={mobiledialog}>
		<ul>
			{#each navlinks as link}
				{#if link.header}
					<li transition:fade>
						<a
							class="link"
							class:active={page.url.pathname.startsWith(link.url)}
							href={link.url}
							on:click={() => mobiledialog.close()}
							on:keydown={() => mobiledialog.close()}>{link.name}</a
						>
					</li>
				{/if}
			{/each}
		</ul>
	</dialog>
</header>

<style lang="scss">
	header {
		padding-top: 2rem;
		width: 100%;
		position: relative;
		margin-bottom: 2rem;
		--mobileopenbuttonsize: 3rem;
	}
	ul {
		display: flex;
		flex-flow: column nowrap;
		justify-content: flex-end;
		position: absolute;
	}
	li {
		display: inline-block;
		list-style-type: none;
		padding: 1.5rem 1.7rem;
		margin: 0;
		font-size: 120%;
		border-bottom: 1px solid var(--black);
		text-align: center;
	}
	.active {
		background: var(--black);
		color: var(--white) !important;
	}
	a {
		font-size: 1.4rem;
	}
	.logodiv {
		display: inline-block;
		margin: 1rem;
		height: clamp(8rem, 10vh, 20rem);
	}
	.link {
		color: var(--black);
		transition:
			color 0.2s,
			background-color 0.2s;
		padding: 8px 12px;
		&:hover {
			background-color: var(--black);
			color: var(--white);
		}
	}
	#mobilenavbutton {
		width: var(--mobileopenbuttonsize);
		height: var(--mobileopenbuttonsize);
		background-color: transparent;
		position: absolute;
		top: 2rem;
		right: 2rem;
		z-index: 50;
		border: none;
		&::before {
			content: '';
			position: absolute;
			width: 100%;
			height: 100%;
			display: block;
			left: 0;

			transform: rotate(0deg) translateY(calc(var(--mobileopenbuttonsize) / 5));
		}
		&::after {
			content: '';
			position: absolute;
			width: 100%;
			height: 100%;
			display: block;
			left: 0;
			transform: rotate(-45deg);
			transform: rotate(0deg) translateY(calc(var(--mobileopenbuttonsize) / -5));
		}
		&::before,
		&::after {
			width: calc(var(--mobileopenbuttonsize) * 0.85);
			background-color: var(--black);
			transform-origin: center;
			height: 2px;
			top: 0.8rem;
			transition: transform 0.2s;
		}
	}
	#mobilenavbutton:has(+ #mobiledialog[open]) {
		&::before {
			transform: rotate(45deg) translateY(0);
		}
		&::after {
			transform: rotate(-45deg) translateY(0);
		}
	}

	ul.desktop {
		display: none;
	}

	#mobiledialog {
		display: inline-block;
		width: 18rem;
		padding: 0 3rem 0 0;
		height: auto;
		position: absolute;
		margin: 0;
		margin-left: auto;
		left: 0;
		top: 0;
		box-shadow: 0 3px 10px -3px #33333388;
		z-index: 40;
		z-index: -1;
		opacity: 0;
		transition: opacity 0.4s;
		&[open] {
			opacity: 1;
			z-index: 40;
		}
		ul {
			position: relative;
		}
	}

	@media (min-width: 800px) {
		dialog {
			display: none;
		}
		ul.desktop {
			width: 100%;
			margin-inline: auto;
			display: flex;
			flex-flow: row nowrap;
			justify-content: center;
		}
		li {
			display: inline-block;
			list-style-type: none;
			padding: 10px 14px;
			margin: 0;
			border-bottom: 1px solid transparent;
		}
		a {
			font-size: 1rem;
		}
		.logodiv {
			margin-block: 1.8rem;
		}

		.link {
			color: var(--black);
			transition:
				color 0.2s,
				background-color 0.2s;
			padding: 8px 12px;
			&:hover {
				background-color: var(--black);
				color: var(--white);
			}
		}
		#mobilenavbutton {
			display: none;
		}
	}
</style>
