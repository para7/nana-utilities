export type ThemePreference = 'system' | 'light' | 'dark';

// static/setup.js も同じキーを読む
const STORAGE_KEY = 'theme-preference';

// ストレージが禁止された環境では localStorage に触れるだけで例外が出るため、保存せず system として扱う
export const loadThemePreference = (): ThemePreference => {
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		return stored === 'light' || stored === 'dark' ? stored : 'system';
	} catch {
		return 'system';
	}
};

const savePreference = (preference: ThemePreference) => {
	try {
		if (preference === 'system') {
			localStorage.removeItem(STORAGE_KEY);
		} else {
			localStorage.setItem(STORAGE_KEY, preference);
		}
	} catch {
		// 保存できなくても、このページ内では選択を反映する
	}
};

export const darkSchemeQuery = () => matchMedia('(prefers-color-scheme: dark)');

// Beer CSS はメディアクエリではなく body の light / dark クラスで配色を切り替える
export const applyThemeMode = (preference: ThemePreference) => {
	const mode =
		preference === 'system' ? (darkSchemeQuery().matches ? 'dark' : 'light') : preference;
	document.body.classList.remove('light', 'dark');
	document.body.classList.add(mode);
};

export const applyThemePreference = (preference: ThemePreference) => {
	applyThemeMode(preference);
	savePreference(preference);
};
