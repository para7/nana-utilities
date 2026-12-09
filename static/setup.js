// src/lib/features/system/theme.ts と同じキー・値を扱う
try {
	const preference = localStorage.getItem('theme-preference');

	if (preference === 'light' || preference === 'dark') {
		document.documentElement.dataset.theme = preference;
	}
} catch {
	// ストレージが禁止された環境では system として扱う
}
