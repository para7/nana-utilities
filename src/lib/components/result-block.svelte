<script lang="ts">
	import CopyButton from './copy-button.svelte';

	type Props = {
		label: string;
		value: string;
		error?: boolean;
	};

	let { label, value, error = false }: Props = $props();
</script>

<section class="result">
	<header>
		<h2>{label}</h2>
		<CopyButton text={value} target={label} disabled={error} />
	</header>
	<pre class:error><code>{value}</code></pre>
</section>

<style>
	.result {
		margin-bottom: var(--mdst-space-md);
	}

	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--mdst-space-md);
		margin-bottom: var(--mdst-space-sm);
	}

	h2 {
		margin: 0;
		font-size: 1rem;
		font-family: var(--mdst-font-mono);
	}

	pre {
		margin: 0;
		min-height: 3rem;
		white-space: pre-wrap;
		word-break: break-all;
	}

	pre.error code {
		color: var(--mdst-color-danger);
	}
</style>
