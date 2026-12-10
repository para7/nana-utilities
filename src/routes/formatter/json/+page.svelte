<script lang="ts">
	import ResultBlock from '#lib/components/result-block.svelte';

	const INDENTS = [
		{ value: 2, label: '2' },
		{ value: 4, label: '4' },
		{ value: 8, label: '8' },
		{ value: '\t', label: 'tab' }
	];

	let inputJson = $state('');
	let indent: number | string = $state(2);

	let result = $derived.by((): { text: string; error: boolean } => {
		if (inputJson === '') {
			return { text: '', error: false };
		}
		try {
			return { text: JSON.stringify(JSON.parse(inputJson), null, indent), error: false };
		} catch (e) {
			return { text: `JSON 形式が正しくありません: ${String(e)}`, error: true };
		}
	});
</script>

<svelte:head>
	<title>JSON フォーマット | Nana Utilities</title>
</svelte:head>

<h1>JSON フォーマット</h1>

<textarea
	aria-label="JSON"
	placeholder="☆ここにJSONを入力☆"
	bind:value={inputJson}
	rows={6}
	aria-invalid={result.error ? 'true' : undefined}></textarea>

<fieldset>
	<legend>インデント</legend>
	{#each INDENTS as option (option.label)}
		<label>
			<input type="radio" name="indent" value={option.value} bind:group={indent} />
			{option.label}
		</label>
	{/each}
</fieldset>

<ResultBlock label="フォーマット結果" value={result.text} error={result.error} />

<style>
	fieldset {
		display: flex;
		flex-wrap: wrap;
		gap: var(--mdst-space-md);
	}

	legend {
		width: 100%;
	}

	label {
		margin: 0;
	}
</style>
