import { expect, type Locator, type Page } from '@playwright/test';

/**
 * 撮影対象の画面カタログ。
 *
 * 画面を 1 つ足す = ここに 1 行足す、で完結するようにしている。
 * name はベースライン画像のファイル名になる。リネームすると差分ではなく
 * 「削除 + 追加」として出るので、既存の name は理由なく変えない。
 */
export type Screen = {
	name: string;
	/** baseURL（paths.base 込み）からの相対パス */
	path: string;
	/** 撮影前の操作。入力後の結果表示など、初期表示では見えない UI を撮るときだけ使う */
	prepare?: (page: Page) => Promise<void>;
};

/**
 * プリレンダリングされた HTML はハイドレーション前から操作できてしまい、
 * その間に入力した値はハイドレーションで捨てられる。結果に反映されるまで入力し直す。
 */
async function fillUntilReflected(input: Locator, value: string, reflected: Locator) {
	await expect(async () => {
		await input.fill(value);
		await expect(reflected).toBeVisible({ timeout: 500 });
	}).toPass();
}

export const SCREENS: Screen[] = [
	{ name: 'top', path: './' },
	{ name: 'about', path: 'about' },
	{ name: 'image-converter', path: 'image-converter' },
	{
		name: 'word-count',
		path: 'word-count',
		prepare: (page) =>
			fillUntilReflected(
				page.getByLabel('テキスト'),
				'Nana Utilities\n文字数カウント',
				page.getByRole('row', { name: '文字数 22' })
			)
	},
	{
		name: 'formatter-json',
		path: 'formatter/json',
		prepare: (page) =>
			fillUntilReflected(
				page.getByLabel('JSON'),
				'{"name":"nana","tags":["utilities","json"],"nested":{"count":1}}',
				page.getByRole('button', { name: 'フォーマット結果をコピー', disabled: false })
			)
	},
	{
		name: 'formatter-json-error',
		path: 'formatter/json',
		prepare: (page) =>
			fillUntilReflected(
				page.getByLabel('JSON'),
				'{"name":',
				page.getByRole('textbox', { name: 'JSON' }).and(page.locator('[aria-invalid="true"]'))
			)
	},
	{
		name: 'encoder-url',
		path: 'encoder/url',
		prepare: (page) =>
			fillUntilReflected(
				page.getByLabel('URL'),
				'https://example.com/検索?q=ナナ ユーティリティ',
				page.getByRole('button', { name: 'encodeURIをコピー', disabled: false })
			)
	},
	{
		name: 'encoder-base64',
		path: 'encoder/base64',
		prepare: (page) =>
			fillUntilReflected(
				page.getByLabel('入力'),
				'Nana Utilities',
				page.getByText('TmFuYSBVdGlsaXRpZXM=')
			)
	},
	{ name: 'uuid-generator', path: 'uuid-generator' }
];
