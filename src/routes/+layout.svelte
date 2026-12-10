<script lang="ts">
	import 'beercss/dist/cdn/beer.min.css';
	import './theme.css';

	import ThemeSelect from '#lib/components/theme-select.svelte';
	import GithubIcon from '#lib/components/github-icon.svelte';
	import { PAGES } from '#lib/ROUTES.ts';
	import { onMount } from 'svelte';
	import { onNavigate } from '$app/navigation';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();

	// Beer CSS の JS は読み込み時に document へ触れるため、プリレンダー中に import できない
	onMount(() => {
		import('beercss');
	});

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

<header>
	<nav class="tiny-space">
		<a href={PAGES['/']} class="brand">Nana Utilities</a>
		<div class="max"></div>
		<a href={PAGES['/about']} class="button transparent">About</a>
		<a
			href="https://github.com/para7/nana-utilities"
			class="button circle transparent"
			aria-label="GitHub リポジトリ"
		>
			<GithubIcon />
		</a>
		<ThemeSelect />
	</nav>
</header>

<main>
	{@render children()}
</main>

<style>
	header {
		view-transition-name: header;
	}

	header,
	main {
		inline-size: 100%;
		max-inline-size: 64rem;
		margin-inline: auto;
	}

	main {
		padding: 1rem 1rem 4rem;
	}

	.brand {
		font-size: 1.375rem;
		font-weight: 700;
		font-style: italic;
		color: var(--primary);
	}

	.button {
		color: var(--on-surface-variant);
	}
</style>
