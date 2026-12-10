<script lang="ts">
	import 'mdst-ui/index.css';
	import './theme.css';

	import ThemeSelect from '#lib/components/theme-select.svelte';
	import GithubIcon from '#lib/components/github-icon.svelte';
	import { PAGES } from '#lib/ROUTES.ts';
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();

	// https://svelte.dev/blog/view-transitions
	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<header class="container">
	<nav>
		<ul>
			<li><a href={PAGES['/']} class="brand">Nana Utilities</a></li>
		</ul>
		<ul>
			<li><a href={PAGES['/about']}>About</a></li>
			<li>
				<a
					href="https://github.com/para7/nana-utilities"
					class="icon-link"
					aria-label="GitHub リポジトリ"
				>
					<GithubIcon />
				</a>
			</li>
			<li><ThemeSelect /></li>
		</ul>
	</nav>
</header>

<main class="container">
	{@render children()}
</main>

<footer class="container">
	<nav>
		<ul>
			<!-- / 以外にいるときのみ表示 -->
			{#if page.url.pathname !== PAGES['/']}
				<li><a href={PAGES['/']}>トップページへ戻る</a></li>
			{/if}
		</ul>
	</nav>
</footer>

<style>
	header {
		view-transition-name: header;
		border-bottom: var(--mdst-border-width) solid var(--mdst-color-border);
	}

	nav {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--mdst-space-md);
		padding-block: var(--mdst-space-md);
	}

	nav ul {
		display: flex;
		align-items: center;
		gap: var(--mdst-space-lg);
		padding: 0;
		list-style: none;
	}

	.brand {
		font-weight: 700;
		white-space: nowrap;
		text-decoration: none;
		font-size: 1.6rem;
		font-style: italic;
	}

	.icon-link {
		display: inline-flex;
	}

	main {
		padding-block: var(--mdst-space-xl);
	}
</style>
