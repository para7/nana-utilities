import { expect, test } from '@playwright/test';
import { SCREENS } from './screens';

test.beforeEach(async ({ page }) => {
	// UUID 生成ページは表示のたびに値が変わる。連番に差し替えて撮るたびに同じ値を出す
	await page.addInitScript(() => {
		let count = 0;
		crypto.randomUUID = () => {
			count += 1;
			return `00000000-0000-4000-8000-${count.toString().padStart(12, '0')}`;
		};
	});
});

for (const screen of SCREENS) {
	test(screen.name, async ({ page }) => {
		await page.goto(screen.path);
		// フォント未適用の状態で撮ると本文の行送りが変わる
		await page.evaluate(() => document.fonts.ready);
		await screen.prepare?.(page);

		// toHaveScreenshot は連続 2 枚が一致するまで撮り直すので、
		// ハイドレーション途中の状態がベースラインになることはない。
		await expect(page).toHaveScreenshot(`${screen.name}.png`, { fullPage: true });
	});
}
