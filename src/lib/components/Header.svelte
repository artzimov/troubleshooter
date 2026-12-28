<script lang="ts">
	import olyphant from '#lib/assets/olyphant.png';
	import barcode from '#lib/assets/barcode.svg';
	import qrcode from '#lib/assets/qrcode.svg';
	import { toggleMode, appState, type Mode } from '#lib/state.svelte.ts';
</script>

{#snippet menuIcon(src: string, id: Mode)}
	<button onclick={() => toggleMode(id)}>
		<img {src} alt={id} class={`header-icon ${appState.mode === id ? ' active' : ' inactive'}`} />
	</button>
{/snippet}

<header>
	<img src={olyphant} alt="olyphant" width="80" />
	<div class="flex gap-3">
		{@render menuIcon(qrcode, 'qrcode')}
		{@render menuIcon(barcode, 'barcode')}
	</div>
</header>

<style>
	.active {
		background-color: var(--color-neutral-200);
	}

	.inactive {
		background-color: var(--color-neutral-400);
	}
</style>
