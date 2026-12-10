<script lang="ts">
	import { ImageConvert } from '#lib/image-convert.client.ts';
	import type { ClipboardEventHandler } from 'svelte/elements';

	let stateText = $state('ペーストされたデータがありません。');
	let loadedImage: HTMLImageElement | null = $state(null);
	let quality = $state(1.0);
	let fileName = $state('');
	let fileBasename = $state('');

	let images = $derived(
		loadedImage === null
			? null
			: {
					pngFileName: `${fileBasename}.png`,
					jpegFileName: `${fileBasename}-${quality.toFixed(1)}.jpg`,
					webpFileName: `${fileBasename}-${quality.toFixed(1)}.webp`,
					jpegSrc: ImageConvert(loadedImage, 'image/jpeg', quality),
					pngSrc: ImageConvert(loadedImage, 'image/png', quality),
					webpSrc: ImageConvert(loadedImage, 'image/webp', quality)
				}
	);

	const onpaste: ClipboardEventHandler<Document> = function (pasteEvent) {
		// 前の画像を破棄
		if (loadedImage?.src) {
			URL.revokeObjectURL(loadedImage?.src);
		}
		loadedImage = null;

		const item = pasteEvent.clipboardData?.items[0];

		if (item === undefined) {
			return;
		}

		if (item.type.indexOf('image') !== 0) {
			stateText = '画像データとして認識できませんでした。';
			return;
		}
		// 画像のブロブを取得します
		const blob = item.getAsFile();

		if (blob === null) {
			stateText = 'データ読み取りに失敗しました: blob is null';
			return;
		}

		const tmpImg = new Image();
		const url = URL.createObjectURL(blob);
		tmpImg.onload = () => {
			fileName = blob.name;
			fileBasename = fileName.split('.').slice(0, -1).join('.');
			loadedImage = tmpImg;
		};
		tmpImg.src = url;
		stateText = '読み込み中…';
	};
</script>

<svelte:document {onpaste} />

<svelte:head>
	<title>画像形式変換 | Nana Utilities</title>
</svelte:head>

<h1>画像形式変換</h1>

<!-- TODO: ファイルアップロードにも対応させる -->
{#if loadedImage && images}
	<div class="grid">
		<figure>
			<img src={loadedImage.src} alt={fileName} />
			<figcaption>{fileName}</figcaption>
		</figure>

		<div>
			<label>
				ファイル名
				<input type="text" bind:value={fileBasename} />
			</label>

			<label>
				JPEG・WebP の品質
				<span class="range">
					<input type="range" min="0.1" max="1.0" step="0.1" bind:value={quality} />
					<output>{quality.toFixed(1)}</output>
				</span>
			</label>

			<div class="downloads">
				<a class="mdst-button" download={images.pngFileName} href={images.pngSrc}>PNG</a>
				<a class="mdst-button" download={images.jpegFileName} href={images.jpegSrc}>JPEG</a>
				<a class="mdst-button" download={images.webpFileName} href={images.webpSrc}>WebP</a>
			</div>
		</div>
	</div>
	<p><small>Ctrl + V で別の画像に差し替えられます。</small></p>
{:else}
	<article class="paste-area">
		<p><kbd>Ctrl</kbd> + <kbd>V</kbd> で画像をペースト</p>
		<p role="status"><small>{stateText}</small></p>
	</article>

	<p>
		ペーストした画像を JPEG・PNG・WebP 形式に変換してダウンロードできます。変換はブラウザの
		<a href="https://developer.mozilla.org/ja/docs/Web/API/HTMLCanvasElement/toDataURL">canvas</a>
		のみで行い、サーバーには送信しません。
	</p>
	<p><small>動作確認は Windows 上の Google Chrome, Firefox でのみ行っています。</small></p>
{/if}

<style>
	figure img {
		max-height: 300px;
		object-fit: contain;
	}

	label {
		display: block;
	}

	.range {
		display: flex;
		align-items: center;
		gap: var(--mdst-space-md);
	}

	.range input {
		margin: 0;
	}

	.range output {
		font-variant-numeric: tabular-nums;
	}

	.downloads {
		display: flex;
		flex-wrap: wrap;
		gap: var(--mdst-space-sm);
	}

	.paste-area {
		text-align: center;
		border: var(--mdst-border-width) dashed var(--mdst-color-border);
		border-radius: var(--mdst-radius);
		padding-block: var(--mdst-space-xl);
	}

	.paste-area p:last-child {
		margin: 0;
	}
</style>
