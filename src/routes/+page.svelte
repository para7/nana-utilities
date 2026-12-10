<script lang="ts">
	import { PAGES } from '#lib/ROUTES.ts';

	const tools = [
		{ href: PAGES['/image-converter'], name: '画像形式変換' },
		{ href: PAGES['/word-count'], name: '文字数カウント' },
		{ href: PAGES['/formatter/json'], name: 'JSON フォーマット' },
		{ href: PAGES['/encoder/url'], name: 'URL エンコード・デコード' },
		{ href: PAGES['/encoder/base64'], name: 'Base64 エンコード・デコード' },
		{ href: PAGES['/uuid-generator'], name: 'UUID 生成' }
	];
</script>

<svelte:head>
	<title>Nana Utilities</title>
</svelte:head>

<h1 class="mdst-sr-only">ツール一覧</h1>

<ul class="tools">
	{#each tools as tool (tool.href)}
		<li><a class="mdst-card mdst-card--interactive" href={tool.href}>{tool.name}</a></li>
	{/each}
	<li><span>n 進数変換</span></li>
</ul>

<style>
	.tools {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
		gap: var(--mdst-space-md);
		padding: 0;
	}

	.tools li {
		list-style: none;
		margin: 0;
	}

	.tools a,
	.tools span {
		display: block;
		height: 100%;
		padding: var(--mdst-space-lg);
		font-weight: 600;
	}

	.tools span {
		color: var(--mdst-color-muted);
		border: var(--mdst-border-width) dashed var(--mdst-color-border);
		border-radius: var(--mdst-radius);
	}
</style>
