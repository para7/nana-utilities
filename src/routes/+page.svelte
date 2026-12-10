<script lang="ts">
	import { PAGES } from '#lib/ROUTES.ts';

	const tools = [
		{ href: PAGES['/image-converter'], name: '画像形式変換', icon: 'image' },
		{ href: PAGES['/word-count'], name: '文字数カウント', icon: 'text_fields' },
		{ href: PAGES['/formatter/json'], name: 'JSON フォーマット', icon: 'data_object' },
		{ href: PAGES['/encoder/url'], name: 'URL エンコード・デコード', icon: 'link' },
		{ href: PAGES['/encoder/base64'], name: 'Base64 エンコード・デコード', icon: 'code' },
		{ href: PAGES['/uuid-generator'], name: 'UUID 生成', icon: 'fingerprint' }
	];
</script>

<svelte:head>
	<title>Nana Utilities</title>
</svelte:head>

<h1 class="visually-hidden">ツール一覧</h1>

<ul class="grid">
	{#each tools as tool (tool.href)}
		<li class="s12 m6 l4">
			<a href={tool.href} class="tool wave">
				<i aria-hidden="true">{tool.icon}</i>
				<span>{tool.name}</span>
			</a>
		</li>
	{/each}
	<li class="s12 m6 l4">
		<span class="tool planned">
			<i aria-hidden="true">pin</i>
			<span>n 進数変換</span>
		</span>
	</li>
</ul>

<style>
	ul {
		list-style: none;
	}

	.tool {
		display: flex;
		align-items: center;
		justify-content: flex-start;
		gap: 1rem;
		block-size: 100%;
		padding: 1rem;
		border-radius: 1rem;
		background-color: var(--surface-container);
		font-size: 1rem;
		font-weight: 500;
	}

	.tool i {
		box-sizing: content-box;
		padding: 0.5rem;
		border-radius: 50%;
		background-color: var(--primary-container);
		color: var(--on-primary-container);
	}

	.planned {
		background: none;
		border: 0.0625rem dashed var(--outline);
		color: var(--on-surface-variant);
	}

	.planned i {
		background-color: var(--surface-container-high);
		color: inherit;
	}
</style>
