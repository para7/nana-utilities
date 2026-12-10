<script lang="ts">
	import { TextCount } from './TextCount';

	let text = $state('');
	let includeBreakLine = $state(true);

	let counts = $derived(TextCount(text, { includeBreakLine }));
	let stats = $derived([
		{ label: '文字数', value: counts.charCount },
		{ label: '全角文字数', value: counts.fullWidthCount },
		{ label: '半角文字数', value: counts.halfWidthCount },
		{ label: 'UTF-8 バイト数', value: counts.byteCount }
	]);
</script>

<svelte:head>
	<title>文字数カウント | Nana Utilities</title>
</svelte:head>

<h1>文字数カウント</h1>

<div class="field border">
	<textarea aria-label="テキスト" placeholder="☆ここにテキストを入力☆" bind:value={text} rows={12}
	></textarea>
</div>

<label class="row">
	<span class="switch">
		<input type="checkbox" bind:checked={includeBreakLine} />
		<span></span>
	</span>
	<span>改行をカウントに含める</span>
</label>

<dl class="grid">
	{#each stats as stat (stat.label)}
		<div class="s6 l3">
			<dt>{stat.label}</dt>
			<dd>{stat.value}</dd>
		</div>
	{/each}
</dl>

<style>
	label.row {
		margin-block-start: 1rem;
		font-size: 0.875rem;
		cursor: pointer;
	}

	dl > div {
		padding: 1rem;
		border-radius: 0.75rem;
		background-color: var(--surface-container);
	}

	dt {
		color: var(--on-surface-variant);
	}

	dd {
		font-size: 2rem;
		line-height: 2.5rem;
		font-variant-numeric: tabular-nums;
		text-align: end;
	}
</style>
