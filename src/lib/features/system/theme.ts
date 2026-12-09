export type ThemePreference = 'system' | 'light' | 'dark';

// static/setup.js も同じキーを読む
const STORAGE_KEY = 'theme-preference';

export const loadThemePreference = (): ThemePreference => {
	const stored = localStorage.getItem(STORAGE_KEY);
	return stored === 'light' || stored === 'dark' ? stored : 'system';
};

export const applyThemePreference = (preference: ThemePreference) => {
	const root = document.documentElement;
	if (preference === 'system') {
		delete root.dataset.theme;
		localStorage.removeItem(STORAGE_KEY);
		return;
	}
	root.dataset.theme = preference;
	localStorage.setItem(STORAGE_KEY, preference);
};
