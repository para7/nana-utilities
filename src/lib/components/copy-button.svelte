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
	const ICON = { idle: 'content_copy', copied: 'check', failed: 'error' };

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
	class="circle transparent"
	onclick={copy}
	disabled={disabled || text === ''}
	aria-label={`${target}をコピー`}
>
	<i>{ICON[status]}</i>
</button>
<span role="status" class="visually-hidden">{STATUS_TEXT[status]}</span>
