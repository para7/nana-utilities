<script lang="ts">
	import '@picocss/pico/css/pico.jade.min.css';
	import './theme.css';

	import ThemeSelect from '#lib/components/theme-select.svelte';
	import GithubIcon from '#lib/components/github-icon.svelte';
	import { PAGES } from '#lib/ROUTES.ts';
	import { onNavigate } from '$app/navigation';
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

<style>
	header {
		view-transition-name: header;
		border-bottom: var(--pico-border-width) solid var(--pico-muted-border-color);
	}

	nav {
		flex-wrap: wrap;
	}

	.brand {
		font-weight: 700;
		white-space: nowrap;
		color: inherit;
	}

	.icon-link {
		display: inline-flex;
		color: inherit;
	}

	main {
		padding-top: calc(var(--pico-spacing) * 2);
	}
</style>
