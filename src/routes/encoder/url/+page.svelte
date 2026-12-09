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

<textarea aria-label="URL" placeholder="☆ここにURLを入力☆" bind:value={inputData} rows={4}
></textarea>

<div class="grid">
	<div>
		<ResultBlock label="encodeURI" value={encoded} />
		<ResultBlock label="decodeURI" value={decoded} />
		<p><small>http から始まる、完全な形式の URL を変換する</small></p>
	</div>
	<div>
		<ResultBlock label="encodeURIComponent" value={encodedComp} />
		<ResultBlock label="decodeURIComponent" value={decodedComp} />
		<p><small>クエリパラメータなど、URL の一部分を変換する</small></p>
	</div>
</div>
