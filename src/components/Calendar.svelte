<script lang="ts">
	import { onMount } from 'svelte';

	const allBoxes: any = [];
	for (let i = 1; i <= 35; i++) {
		allBoxes.push(i);
	}
	onMount(() => {
		const now = new Date();
		const dayOffset = new Date(now.getFullYear(), now.getMonth(), 1).getDay();
		const maxDaysInCurrentMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
		const today = now.getDate();
		let dateNum = 1;
		for (let i = dayOffset; i <= maxDaysInCurrentMonth; i++) {
			document.getElementsByClassName('dayslot')[i].innerText = dateNum.toString();
			if (dateNum === today) {
				document.getElementsByClassName('dayslot')[i].classList.add('activeday');
			}
			dateNum++;
		}
	});

	export let style: string | null = null;
</script>

<div>
	<div class="calendar" {style}>
		<div class="legendslot">S</div>
		<div class="legendslot">M</div>
		<div class="legendslot">T</div>
		<div class="legendslot">W</div>
		<div class="legendslot">R</div>
		<div class="legendslot">F</div>
		<div class="legendslot">S</div>
		{#each allBoxes as box, i}
			{#if (i + 1) % 7 === 0 || (i + 1) % 7 === 1}
				<div class="dayslot weekend" />
			{:else}
				<div class="dayslot" />
			{/if}
		{/each}
	</div>
</div>

<style lang="scss">
	@import '../styles/variables';
	.calendar {
		display: grid;
		grid-template-columns: repeat(7, 1fr);
		grid-template-rows: 1.2rem repeat(5, 1fr);
		aspect-ratio: 1 / 1;
		max-width: 26rem;
		border-radius: 6px;
		box-shadow: 0 4px 10px -4px #33333388;
		margin-inline: auto;
	}
	.dayslot {
		background: #fefefe;
		outline: 1px solid #ddd;
		display: grid;
		place-items: center;
	}

	.legendslot {
		background-color: #ddd;
		outline: 1px solid #ddd;
		font-size: 80%;
		text-align: center;
		vertical-align: center;
	}
	:global(div.activeday) {
		background: linear-gradient(to bottom right, $secondary, $primary 65%, $primary) !important;
		color: white;
	}
	.weekend {
		background-color: #f4f4f4;
		color: #ccc;
	}
</style>
