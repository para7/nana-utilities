// src/lib/features/system/theme.ts と同じキー・値を扱う
const preference = localStorage.getItem('theme-preference');

if (preference === 'light' || preference === 'dark') {
	document.documentElement.dataset.theme = preference;
}
