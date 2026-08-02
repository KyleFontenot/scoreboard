<script lang="ts">
	export let style: string | null = null;
</script>

<hr class="hr" {style} />

<style lang="scss">
	.hr {
		width: 80%;
		border: none;
		/* border-top-color: var(--black);
    border-top-width: 1px; */
		height: 1px;
		outline: none;
		background: radial-gradient(circle at center, var(--black), transparent);
	}
</style>
