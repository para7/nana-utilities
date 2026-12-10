<script lang="ts">
	import ResultBlock from '#lib/components/result-block.svelte';

	let inputData = $state('');

	let encoded = $derived(encodeURI(inputData));
	let decoded = $derived(decodeURI(inputData));
	let encodedComp = $derived(encodeURIComponent(inputData));
	let decodedComp = $derived(decodeURIComponent(inputData));
</script>

<svelte:head>
	<title>URL エンコード・デコード | Nana Utilities</title>
</svelte:head>

<h1>URL エンコード・デコード</h1>

<div class="field border">
	<textarea aria-label="URL" placeholder="☆ここにURLを入力☆" bind:value={inputData} rows={4}
	></textarea>
</div>

<section>
	<h2>http から始まる、完全な形式の URL</h2>
	<div class="grid">
		<div class="s12 m6"><ResultBlock label="encodeURI" value={encoded} /></div>
		<div class="s12 m6"><ResultBlock label="decodeURI" value={decoded} /></div>
	</div>
</section>

<section>
	<h2>URL の一部分</h2>
	<div class="grid">
		<div class="s12 m6"><ResultBlock label="encodeURIComponent" value={encodedComp} /></div>
		<div class="s12 m6"><ResultBlock label="decodeURIComponent" value={decodedComp} /></div>
	</div>
</section>

<style>
	section {
		margin-block-start: 2rem;
	}

	h2 {
		font-size: 1rem;
		font-weight: 500;
	}
</style>
