// src/lib/features/system/theme.ts と同じキー・値を扱う
// body の配色クラスを参照するため、body の先頭で読み込む
{
	let preference = 'system';
	try {
		preference = localStorage.getItem('theme-preference') ?? 'system';
	} catch {
		// ストレージが禁止された環境では system として扱う
	}

	const dark =
		preference === 'dark' ||
		(preference !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
	document.body.classList.add(dark ? 'dark' : 'light');
}
