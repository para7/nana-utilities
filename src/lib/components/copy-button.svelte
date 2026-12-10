<script lang="ts">
	type Props = {
		text: string;
		/** 何をコピーするか。読み上げで複数のコピーボタンを区別する */
		target: string;
		disabled?: boolean;
	};

	let { text, target, disabled = false }: Props = $props();

	let status: 'idle' | 'copied' | 'failed' = $state('idle');
	let timer: ReturnType<typeof setTimeout> | undefined;

	const STATUS_TEXT = { idle: '', copied: 'コピーしました', failed: 'コピーできませんでした' };

	async function copy() {
		clearTimeout(timer);
		try {
			await navigator.clipboard.writeText(text);
			status = 'copied';
		} catch {
			status = 'failed';
		}
		timer = setTimeout(() => {
			status = 'idle';
		}, 2000);
	}
</script>

<button
	type="button"
	class="secondary outline"
	onclick={copy}
	disabled={disabled || text === ''}
	aria-label={`${target}をコピー`}
>
	{status === 'copied' ? 'コピー済み' : 'コピー'}
</button>
<span role="status" class="visually-hidden">{STATUS_TEXT[status]}</span>

<style>
	button {
		margin: 0;
		padding: 0.25rem 0.75rem;
		font-size: 0.875rem;
		white-space: nowrap;
	}
</style>
