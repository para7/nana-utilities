<script lang="ts">
	import CopyButton from './copy-button.svelte';

	type Props = {
		label: string;
		value: string;
		error?: boolean;
	};

	let { label, value, error = false }: Props = $props();
</script>

<section>
	<div class="row">
		<h2 class="max">{label}</h2>
		<CopyButton text={value} target={label} disabled={error} />
	</div>
	<pre class:error><code>{value}</code></pre>
</section>

<style>
	h2 {
		font-size: 0.875rem;
		font-weight: 500;
		font-family: monospace;
		color: var(--on-surface-variant);
	}

	pre {
		margin-block-start: 0.25rem;
		min-block-size: 3.5rem;
		border-radius: 0 0.5rem 0.5rem 0;
		word-break: break-all;
	}

	pre code {
		padding: 0;
		background: none;
	}

	pre.error {
		border-color: var(--error);
		color: var(--error);
	}
</style>
