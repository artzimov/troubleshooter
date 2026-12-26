<script>
	import barcode from '#lib/assets/barcode2.svg';
	import qrcode from '#lib/assets/qrcode.svg';
</script>

<header>
	<h1>RFH</h1>
	<div class="flex gap-3">
		<img src={barcode} alt="" height="30" width="30" />
		<img src={qrcode} alt="" height="30" width="30" />
	</div>
</header>

<div class="flex justify-center gap-6">
	<div class="flex gap-3">
		<img src={barcode} alt="" class="imagge" />
		<img src={qrcode} alt="" class="imagge" />
	</div>
</div>

<style>
	header {
		display: flex;
		height: 80px;
		border-bottom: 2px solid black;
		justify-content: space-between;
		align-items: center;
		padding-left: 30px;
		padding-right: 30px;
	}

	.imagge {
		background-color: white;
		width: 120px;
		height: 120px;
		border: 2px solid orange;
	}
</style>
