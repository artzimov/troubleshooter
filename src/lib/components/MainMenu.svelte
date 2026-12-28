<script lang="ts">
	import { codeData } from '#lib/data/data.ts';
	import { appState, selectCode, type Code } from '#lib/state.svelte.ts';
</script>

{#snippet item(x: Code)}
	<button class={appState.selectedCode === x ? 'active' : 'inactive'} onclick={() => selectCode(x)}>
		{codeData[x].displayName}
	</button>
{/snippet}

<div class="menu">
	<!--<h1>Select code:</h1>-->
	<div>
		{@render item('e244')}
		{@render item('e245')}
	</div>
	<div>
		{@render item('a')}
		{@render item('b')}
		{@render item('c')}
	</div>
	<div>
		{@render item('xa')}
		{@render item('xb')}
		{@render item('xc')}
	</div>
	<div>
		{@render item('inslagscan')}
		{@render item('vraag248')}
	</div>
</div>

<style>
	.menu {
		background-color: var(--color-mauve-900);
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 400px;
		border-right: 2px solid black;
	}

	.menu > div {
		display: flex;
		flex-direction: column;
		margin-top: 18px;
	}

	button {
		width: 200px;
		padding: 6px;
		border: 1px solid black;
		border-radius: 4px;
		margin: 6px;
	}

	.active {
		background-color: var(--color-mauve-700);
	}

	.inactive {
		background-color: var(--color-mauve-800);
	}
</style>
