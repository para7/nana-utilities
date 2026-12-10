<script lang="ts">
	import { TextCount } from './TextCount';

	let text = $state('');
	let includeBreakLine = $state(true);

	let counts = $derived(TextCount(text, { includeBreakLine }));
</script>

<svelte:head>
	<title>文字数カウント | Nana Utilities</title>
</svelte:head>

<h1>文字数カウント</h1>

<textarea aria-label="テキスト" placeholder="☆ここにテキストを入力☆" bind:value={text} rows={12}
></textarea>

<label>
	<input type="checkbox" role="switch" bind:checked={includeBreakLine} />
	改行をカウントに含める
</label>

<table>
	<tbody>
		<tr><th scope="row">文字数</th><td>{counts.charCount}</td></tr>
		<tr><th scope="row">全角文字数</th><td>{counts.fullWidthCount}</td></tr>
		<tr><th scope="row">半角文字数</th><td>{counts.halfWidthCount}</td></tr>
		<tr><th scope="row">UTF-8 バイト数</th><td>{counts.byteCount}</td></tr>
	</tbody>
</table>

<style>
	label {
		margin-block: var(--mdst-space-md);
	}

	/* modest-ui の th は列見出し向けの装飾のため、行見出しでは td と揃える */
	th {
		padding-block: var(--mdst-space-md);
		font-size: inherit;
		text-transform: none;
		letter-spacing: normal;
		color: inherit;
		border-bottom-color: var(--mdst-color-subtle);
	}

	tr:last-child th {
		border-bottom: none;
	}

	td {
		text-align: right;
		font-variant-numeric: tabular-nums;
	}
</style>
