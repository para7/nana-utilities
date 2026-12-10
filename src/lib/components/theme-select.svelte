<script lang="ts">
	import { onMount } from 'svelte';
	import {
		applyThemeMode,
		applyThemePreference,
		darkSchemeQuery,
		loadThemePreference,
		type ThemePreference
	} from '#lib/features/system/theme.ts';

	const NEXT: Record<ThemePreference, ThemePreference> = {
		system: 'light',
		light: 'dark',
		dark: 'system'
	};
	const ICON: Record<ThemePreference, string> = {
		system: 'brightness_auto',
		light: 'light_mode',
		dark: 'dark_mode'
	};
	const LABEL: Record<ThemePreference, string> = {
		system: 'システム',
		light: 'ライト',
		dark: 'ダーク'
	};

	let preference: ThemePreference = $state('system');
	let label = $derived(`テーマ: ${LABEL[preference]}`);

	onMount(() => {
		preference = loadThemePreference();

		const query = darkSchemeQuery();
		const onchange = () => {
			if (preference === 'system') applyThemeMode('system');
		};
		query.addEventListener('change', onchange);
		return () => query.removeEventListener('change', onchange);
	});

	function next() {
		preference = NEXT[preference];
		applyThemePreference(preference);
	}
</script>

<button type="button" class="circle transparent" aria-label={label} onclick={next}>
	<i>{ICON[preference]}</i>
	<div class="tooltip bottom" aria-hidden="true">{label}</div>
</button>
