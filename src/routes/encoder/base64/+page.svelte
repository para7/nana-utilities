<script lang="ts">
	import ResultBlock from '#lib/components/result-block.svelte';
	import { Base64ToString, StringToBase64 } from './convert';

	let inputData = $state('');
	let encoded = $derived(StringToBase64(inputData));
	let decoded = $derived(Base64ToString(inputData));
</script>

<svelte:head>
	<title>Base64 エンコード・デコード | Nana Utilities</title>
</svelte:head>

<h1>Base64 エンコード・デコード</h1>

<textarea aria-label="入力" placeholder="☆ここにテキストを入力☆" bind:value={inputData} rows={4}
></textarea>

<ResultBlock label="encode" value={encoded} />
<ResultBlock label="decode" value={decoded.text} error={decoded.hasError} />
