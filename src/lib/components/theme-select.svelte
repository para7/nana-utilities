<script lang="ts">
	import { onMount } from 'svelte';
	import {
		applyThemePreference,
		loadThemePreference,
		type ThemePreference
	} from '#lib/features/system/theme.ts';

	let preference: ThemePreference = $state('system');

	onMount(() => {
		preference = loadThemePreference();
	});
</script>

<select
	aria-label="テーマ"
	bind:value={preference}
	onchange={() => applyThemePreference(preference)}
>
	<option value="system">システム</option>
	<option value="light">ライト</option>
	<option value="dark">ダーク</option>
</select>
