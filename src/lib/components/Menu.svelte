<script>
	import olyphant from '#lib/assets/olyphant.png';
	import barcode from '#lib/assets/barcode.svg';
	import qrcode from '#lib/assets/qrcode.svg';
</script>

<header>
	<div><img src={olyphant} alt="olyphant" width="100" /></div>
	<div class="flex gap-3">
		<img src={barcode} alt="" height="30" width="30" />
		<img src={qrcode} alt="" height="30" width="30" />
	</div>
</header>

<div class="flex justify-center gap-6">
	<div class="flex gap-3">
		<img src={barcode} alt="" class="header-icon" />
		<img src={qrcode} alt="" class="header-icon" />
	</div>
</div>

<style>
	header {
		display: flex;
		height: 120px;
		border-bottom: 2px solid black;
		justify-content: space-between;
		align-items: center;
		padding-left: 30px;
		padding-right: 30px;
	}

	.header-icon {
		background-color: grey;
		width: 120px;
		height: 120px;
		border: 2px solid black;
	}
</style>
