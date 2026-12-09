<script lang="ts">
	import CopyButton from '#lib/components/copy-button.svelte';
	import { generateUUID, generateMultipleUUIDs, isValidUUID } from './generator';

	const MAX_COUNT = 100;

	let singleUuid = $state(generateUUID());
	let multipleCount = $state(5);
	let multipleUuids: string[] = $state(generateMultipleUUIDs(5));
	let validationInput = $state('');
	let isValid = $derived(validationInput ? isValidUUID(validationInput) : null);

	const regenerateMultiple = () => {
		multipleCount = Math.min(Math.max(Math.trunc(multipleCount) || 1, 1), MAX_COUNT);
		multipleUuids = generateMultipleUUIDs(multipleCount);
	};
</script>

<svelte:head>
	<title>UUID 生成 | Nana Utilities</title>
</svelte:head>

<h1>UUID 生成</h1>

<section>
	<div class="uuid-row single">
		<code>{singleUuid}</code>
		<CopyButton text={singleUuid} />
		<button type="button" class="secondary outline" onclick={() => (singleUuid = generateUUID())}>
			再生成
		</button>
	</div>
</section>

<section>
	<h2>まとめて生成</h2>
	<form
		role="group"
		onsubmit={(e) => {
			e.preventDefault();
			regenerateMultiple();
		}}
	>
		<input
			type="number"
			aria-label="生成する個数"
			bind:value={multipleCount}
			min="1"
			max={MAX_COUNT}
		/>
		<button type="submit">生成</button>
	</form>
	<ol>
		{#each multipleUuids as uuid, index (uuid)}
			<li>
				<div class="uuid-row">
					<code>{uuid}</code>
					<CopyButton text={uuid} target={`${index + 1} 番目の UUID`} />
				</div>
			</li>
		{/each}
	</ol>
</section>

<section>
	<h2>検証</h2>
	<input
		type="text"
		aria-label="検証する UUID"
		placeholder="00000000-0000-4000-8000-000000000000"
		bind:value={validationInput}
		aria-invalid={isValid === null ? undefined : !isValid}
		aria-describedby="validation-result"
	/>
	<small id="validation-result">
		{#if isValid !== null}
			{isValid ? 'UUID として正しい形式です' : 'UUID として正しくない形式です'}
		{/if}
	</small>
</section>

<style>
	.uuid-row {
		display: flex;
		align-items: center;
		gap: calc(var(--pico-spacing) * 0.5);
		flex-wrap: wrap;
	}

	.uuid-row code {
		flex: 1;
		min-width: 0;
		word-break: break-all;
	}

	.single code {
		padding: var(--pico-spacing);
		font-size: 1.25rem;
	}

	.single button {
		margin: 0;
		padding: 0.25rem 0.75rem;
		font-size: 0.875rem;
	}

	form {
		max-width: 20rem;
	}

	form button {
		flex: none;
		white-space: nowrap;
	}

	ol {
		padding-left: 2.5em;
	}

	ol li {
		margin-bottom: calc(var(--pico-spacing) * 0.5);
	}

	input[type='text'] {
		font-family: var(--pico-font-family-monospace);
	}
</style>
