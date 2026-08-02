<script lang="ts">
	import "../../styles/fonts.css";
	import "../../styles/builtin/global.css";
	import "../../styles/custom.css";
	import Button from "$components/Button.svelte";
	import type { LayoutProps } from "./$types";

	const { data, children }: LayoutProps = $props();
</script>

<div class="layout">
	<div class="topheader">
		<div>
			<a href="/admin"><h1 class="h1">Admin Panel</h1></a>
			<Button type="link" href="/" minimal text="Back to full site" />
		</div>
		<a href="/profile">{data.session?.user ?? ""}</a>
	</div>
	<aside>
		<ul>
			<a href="/admin/blog">Blog</a>
		</ul>
	</aside>
	{@render children?.()}
</div>

<style>
	.layout {
		display: grid;
		grid-template-columns: 1fr;
	}
	aside {
		display: block;
		flex-flow: row wrap;
		justify-content: space-around;
		padding-block: 1.5rem;
		border-bottom: 1px solid var(--black-3);
		& > ul {
			display: flex;
			flex-flow: row wrap;
			justify-content: space-around;
		}
	}
	@media (min-width: 900px) {
		.layout {
			grid-template-columns: min-content 1fr;
		}
		.topheader {
			grid-column: 1 / -1;
		}
		aside {
			padding-right: 3rem;
			padding-top: 2rem;
			flex-flow: column nowrap;
			justify-content: space-around;
			border-right: 1px solid var(--black-3);
			border-bottom: none;
			& > ul {
				gap: 1rem;
			}
		}
	}

	.topheader {
		display: flex;
		flex-flow: row wrap;
		justify-content: space-between;
		align-items: center;
		height: 5rem;
		padding-inline: 1rem;
	}
	.h1 {
		font-size: 1.4rem;
		margin: 0;
		margin-right: 1rem;
		display: inline-block;
	}
</style>
