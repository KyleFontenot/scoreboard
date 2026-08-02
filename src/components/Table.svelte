<script lang="ts">
	export let style: string | null = null,
		spreadsheet: boolean = false,
		grid: boolean = false;
</script>

<table class:grid class:table={!grid} class:spreadsheet {style}>
	<slot />
</table>

<style lang="scss" global>
	$tableborderwidth: 1px;
	$tableborderradius: 8px;

	.table {
		background-color: white;
		transition: background-color 0.5s;
		transition-timing-function: ease;
		width: 100%;
		// font-size: 110%;
		font-family: 'Inter';
		display: table;
		border-radius: $tableborderradius;
		& :global(th) {
			font-weight: 500;
			padding: 10px 10px;
			transition: background-color 0.2s;
			font-size: 1.3rem;
		}
		& > :global(thead) {
			border-width: 1px;
			// display: block;
			// width: 100%;
			border-top-left-radius: $tableborderradius;
		}
		& :global(tr) {
			position: relative;
			& :global(th) {
				// cursor: pointer;
				padding: 14px 14px;
				border-color: #dfdfdf;
				border-style: solid;
				border-width: $tableborderwidth;
				border-bottom-width: 0;
				border-left-width: 1px;
				border-right-width: 1px;
				:global(th:first-of-type) {
					// border-right-width: 0px;
					border-left-width: 1px;
				}
			}
			&:first-of-type {
				:global(td:first-of-type) {
					border-top-left-radius: $tableborderradius;
				}

				:global(td:last-of-type) {
					border-top-right-radius: $tableborderradius;
				}
			}

			&:last-of-type {
				& :global(td) {
					border-bottom-width: $tableborderwidth;
				}
				& :global(td:first-of-type) {
					border-bottom-left-radius: $tableborderradius;
				}
				& :global(td:last-of-type) {
					border-bottom-right-radius: $tableborderradius;
				}
			}

			& :global(td) {
				padding: 10px 12px;
				border-color: #dfdfdf;
				border-style: solid;
				border-width: $tableborderwidth;
				vertical-align: center;
				// border-bottom-width: 0;
			}
			& :global(td:first-of-type) {
				// border-right-width: 0px;
				border-left-width: 1px;
			}
			& :global(td:last-of-type) {
				// border-left-width: 0px;
			}

			// &:first-of-type {
			// 	td:first-of-type {
			// 		border-top-left-radius: $tableborderradius;
			// 	}

			// 	td:last-of-type {
			// 		border-top-right-radius: $tableborderradius;
			// 	}
			// }
			& :global(tr:first-of-type td:first-of-type) {
				border-top-left-radius: $tableborderradius;
			}
			& :global(tr:first-of-type td:last-of-type) {
				border-top-right-radius: $tableborderradius;
			}

			// &:last-of-type {
			// 	& td {
			// 		border-bottom-width: $tableborderwidth;
			// 	}
			// 	td:first-of-type {
			// 		border-bottom-left-radius: $tableborderradius;
			// 	}
			// 	td:last-of-type {
			// 		border-bottom-right-radius: $tableborderradius;
			// 	}
			// }

			& :global(tr:last-of-type td) {
				border-bottom-width: $tableborderwidth;
			}
			& :global(tr:last-of-type td:first-of-type) {
				border-bottom-left-radius: $tableborderradius;
			}
			& :global(tr:last-of-type td:last-of-type) {
				border-bottom-right-radius: $tableborderradius;
			}
		}
	}
	.spreadsheet {
		empty-cells: show;
		overflow-x: scroll;
		display: block;
		width: 100%;
		max-width: calc(100vw - 16rem);
		& :global(td) {
			border: 1px solid #333;
		}
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(7rem, 1fr));
		grid-auto-rows: 1fr;
	}
</style>
