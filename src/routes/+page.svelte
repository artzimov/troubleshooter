<script lang="ts">
	import olyphant from '#lib/assets/olyphant.png';
	import barcode from '#lib/assets/barcode.svg';
	import qrcode from '#lib/assets/qrcode.svg';

	type Code = 'qrcode' | 'barcode';
	let code: Code = $state('qrcode');

	function toggleCode(x: Code) {
		code = x;
	}
</script>

{#snippet menuIcon(src: string, id: Code)}
	<button onclick={() => toggleCode(id)}>
		<img {src} alt={id} class={`header-icon ${code === id ? ' active' : ' inactive'}`} />
	</button>
{/snippet}

<header>
	<img src={olyphant} alt="olyphant" width="100" />
	<div class="flex gap-3">
		{@render menuIcon(qrcode, 'qrcode')}
		{@render menuIcon(barcode, 'barcode')}
	</div>
</header>

<main></main>

<style>
	.active {
		background-color: var(--color-neutral-200);
	}

	.inactive {
		background-color: var(--color-neutral-400);
	}
</style>
