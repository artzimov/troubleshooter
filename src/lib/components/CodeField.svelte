<script lang="ts">
	//import svg from '#lib/assets/copy.svg';
	import { appState } from '#lib/state.svelte.ts';
</script>

<!--{#snippet item(x: Code)}
	<button class={appState.selectedCode === x ? 'active' : 'inactive'} onclick={() => selectCode(x)}>
		{codeData[x].displayName}
	</button>
{/snippet}-->

<div class="flex w-full items-center justify-center">
	<img width="400" alt="" src={`/${appState.selectedCode}.png`} />
</div>

<!--<div class="clipboard">
	<img width="30" class="icon" src={svg} />
</div>-->

<style>
	.icon path {
		stroke: grey;
	}

	.icon:hover path {
		stroke: orange;
	}

	.clipboard {
		position: relative;
		right: 20px;
		top: 20px;
	}
</style>
