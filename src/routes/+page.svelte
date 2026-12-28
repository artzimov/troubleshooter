<script lang="ts">
	import CodeField from '#lib/components/CodeField.svelte';
	import Header from '#lib/components/Header.svelte';
	import MainMenu from '#lib/components/MainMenu.svelte';
	//import { appState } from '#lib/state.svelte.ts';
</script>

<Header />

<main>
	<MainMenu />
	<CodeField />
</main>

<footer>
	<a href="https://github.com/artzimov/troubleshooter" target="_blank">
		<img alt="github share icon" src="https://i.imgur.com/5Qr1cEC.png" width="20" height="20" />
	</a>
</footer>

<style>
</style>
