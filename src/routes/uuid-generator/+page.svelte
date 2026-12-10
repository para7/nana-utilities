<script lang="ts">
	import CopyButton from '#lib/components/copy-button.svelte';
	import { generateUUID, generateMultipleUUIDs, isValidUUID } from './generator';

	const MAX_COUNT = 100;
	const DEFAULT_COUNT = 5;

	let singleUuid = $state(generateUUID());
	let multipleCount = $state(DEFAULT_COUNT);
	let multipleUuids: string[] = $state(generateMultipleUUIDs(DEFAULT_COUNT));
	let validationInput = $state('');
	let isValid = $derived(validationInput ? isValidUUID(validationInput) : null);
</script>

<svelte:head>
	<title>UUID 生成 | Nana Utilities</title>
</svelte:head>

<h1>UUID 生成</h1>

<section>
	<div class="uuid-row single">
		<code>{singleUuid}</code>
		<CopyButton text={singleUuid} target="UUID" />
		<button type="button" class="mdst-button--sm" onclick={() => (singleUuid = generateUUID())}>
			再生成
		</button>
	</div>
</section>

<section>
	<h2>まとめて生成</h2>
	<form
		class="group"
		onsubmit={(e) => {
			e.preventDefault();
			multipleUuids = generateMultipleUUIDs(multipleCount);
		}}
	>
		<input
			type="number"
			aria-label="生成する個数"
			bind:value={multipleCount}
			min="1"
			max={MAX_COUNT}
			required
		/>
		<button type="submit" class="mdst-button--solid">生成</button>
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
		aria-invalid={isValid === false ? 'true' : undefined}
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
		gap: var(--mdst-space-sm);
		flex-wrap: wrap;
	}

	.uuid-row code {
		flex: 1;
		min-width: 0;
		word-break: break-all;
	}

	.single code {
		padding: var(--mdst-space-md);
		font-size: 1.25rem;
	}

	.group {
		display: flex;
		max-width: 20rem;
	}

	.group input {
		border-start-end-radius: 0;
		border-end-end-radius: 0;
	}

	.group button {
		flex: none;
		margin-inline-start: calc(var(--mdst-border-width) * -1);
		border-start-start-radius: 0;
		border-end-start-radius: 0;
		white-space: nowrap;
	}

	ol {
		padding-left: 2.5em;
	}

	ol li {
		margin-bottom: var(--mdst-space-sm);
	}

	input[type='text'] {
		font-family: var(--mdst-font-mono);
	}
</style>
