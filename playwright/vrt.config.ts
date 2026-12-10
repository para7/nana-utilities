import { defineConfig, devices } from '@playwright/test';

/**
 * VRT (Visual Regression Test) 用の設定。
 *
 * 目的は「どの画面に変更が入ったか」を PR の差分で見えるようにすること。
 * ベースライン画像を git にコミットしておき、CI で撮り直したものと比較する。
 * 差分が出たら撮り直してコミットする（PR では CI が積む）＝ 変更が入った画面が
 * PR のファイル一覧に並ぶ。画像の中身を目視する運用ではないので、
 * 「変わっていないはずの画面が変わっていないこと」を確実に検出できる側に倒す。
 *
 * 環境差でピクセルがずれると運用が破綻するため、実行は Docker 前提（pnpm vrt）。
 * 素の playwright test で走らせるとホストのフォントで撮れてしまう。
 */
/*
 * 描画をマシンに依存させないための起動オプション。Docker でフォントとブラウザは揃うが、
 * ヒンティングと Skia の CPU 最適化はホスト側の差が出るので、明示的に無効化する。
 * ここを変えると全ベースラインが撮り直しになる。
 */
const launchOptions = {
	args: [
		'--force-color-profile=srgb',
		'--font-render-hinting=none',
		'--disable-font-subpixel-positioning',
		'--disable-lcd-text',
		'--disable-skia-runtime-opts'
	]
};

const PORT = 4173;

export default defineConfig({
	testDir: './vrt',
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: 0,
	timeout: 10000,
	// {projectName} = viewport・配色名。差分を見る人がファイル名だけで画面を特定できるようにする。
	snapshotPathTemplate: 'vrt/__screenshots__/{projectName}/{arg}{ext}',
	reporter: [
		[
			'html',
			{
				outputFolder: 'report-vrt',
				open: process.env.SKIP_REPORT ? 'never' : 'on-failure'
			}
		]
	],
	outputDir: 'test-results-vrt',
	use: {
		// paths.base を付けて配信されるので、screens.ts の path は先頭に / を付けない相対パスで書く
		baseURL: `http://localhost:${PORT}/nana-utilities/`,
		locale: 'ja-JP',
		timezoneId: 'Asia/Tokyo',
		contextOptions: { reducedMotion: 'reduce' },
		deviceScaleFactor: 1,
		trace: 'retain-on-failure'
	},
	expect: {
		toHaveScreenshot: {
			animations: 'disabled',
			caret: 'hide',
			// deviceScaleFactor: 1 と合わせて、画像サイズを CSS ピクセルに固定する
			scale: 'css',
			// 緩めた事実が残るように、閾値はこの 1 箇所に集約する
			maxDiffPixels: 0,
			// 既定の 0.2 は淡い色の変更を見逃し、0 は CPU 差によるアンチエイリアスの揺れで落ちる（room.nanaket.dev #420 で決めた値）
			threshold: 0.03
		}
	},
	/*
	 * isMobile / hasTouch は有効にしていない。CSS はブレークポイント（幅）と
	 * prefers-color-scheme だけで分岐していて、hover / pointer メディアクエリを使っていないため。
	 * ダークは配色の変数が切り替わるだけでレイアウトは変わらないので、desktop の幅だけで撮る。
	 */
	projects: [
		{
			name: 'desktop',
			use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 }, launchOptions }
		},
		{
			name: 'mobile',
			use: { ...devices['Desktop Chrome'], viewport: { width: 390, height: 844 }, launchOptions }
		},
		{
			name: 'desktop-dark',
			use: {
				...devices['Desktop Chrome'],
				viewport: { width: 1280, height: 800 },
				colorScheme: 'dark',
				launchOptions
			}
		}
	],
	webServer: {
		// ビルドは pnpm vrt がホスト側で済ませている
		command: `npx vite preview --port ${PORT} --strictPort`,
		cwd: '..',
		url: `http://localhost:${PORT}/nana-utilities/`,
		reuseExistingServer: false
	}
});
