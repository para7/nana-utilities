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
		<figure class="s12 m6">
			<img src={loadedImage.src} alt={fileName} />
			<figcaption>{fileName}</figcaption>
		</figure>

		<div class="s12 m6">
			<div class="field label border">
				<input id="file-basename" type="text" bind:value={fileBasename} />
				<label for="file-basename">ファイル名</label>
			</div>

			<label for="quality">JPEG・WebP の品質</label>
			<div class="row">
				<div class="slider">
					<input id="quality" type="range" min="0.1" max="1.0" step="0.1" bind:value={quality} />
					<span></span>
				</div>
				<output for="quality">{quality.toFixed(1)}</output>
			</div>

			<nav class="wrap">
				<a class="button" download={images.pngFileName} href={images.pngSrc}>
					<i aria-hidden="true">download</i><span>PNG</span>
				</a>
				<a class="button" download={images.jpegFileName} href={images.jpegSrc}>
					<i aria-hidden="true">download</i><span>JPEG</span>
				</a>
				<a class="button" download={images.webpFileName} href={images.webpSrc}>
					<i aria-hidden="true">download</i><span>WebP</span>
				</a>
			</nav>
		</div>
	</div>
	<p class="hint"><kbd>Ctrl</kbd> + <kbd>V</kbd> で別の画像に差し替え</p>
{:else}
	<div class="paste-area">
		<i class="extra" aria-hidden="true">content_paste</i>
		<p><kbd>Ctrl</kbd> + <kbd>V</kbd> で画像をペースト</p>
		<p role="status" class="hint">{stateText}</p>
	</div>

	<p>
		ペーストした画像を JPEG・PNG・WebP 形式に変換してダウンロードできます。変換はブラウザの
		<a href="https://developer.mozilla.org/ja/docs/Web/API/HTMLCanvasElement/toDataURL">canvas</a>
		のみで行い、サーバーには送信しません。
	</p>
	<p class="hint">動作確認は Windows 上の Google Chrome, Firefox でのみ行っています。</p>
{/if}

<style>
	figure img {
		inline-size: 100%;
		max-block-size: 20rem;
		object-fit: contain;
		border-radius: 0.75rem;
		background-color: var(--surface-container);
	}

	figcaption {
		margin-block-start: 0.5rem;
		color: var(--on-surface-variant);
		word-break: break-all;
	}

	label[for='quality'] {
		display: block;
		margin-block-start: 1.5rem;
		color: var(--on-surface-variant);
	}

	/* .slider.max は Beer CSS では太いスライダーの指定になるため、幅は自前で伸ばす */
	.slider {
		flex: 1;
	}

	output {
		font-variant-numeric: tabular-nums;
	}

	nav {
		margin-block-start: 1.5rem;
	}

	.paste-area {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
		padding-block: 4rem;
		border: 0.125rem dashed var(--outline);
		border-radius: 1rem;
		color: var(--on-surface-variant);
		font-size: 1rem;
	}

	.paste-area p {
		margin: 0;
	}

	.hint {
		font-size: 0.75rem;
		color: var(--on-surface-variant);
	}
</style>
