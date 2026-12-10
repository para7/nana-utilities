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

<div class="single row">
	<code class="max">{singleUuid}</code>
	<CopyButton text={singleUuid} target="UUID" />
	<button
		type="button"
		class="circle transparent"
		aria-label="再生成"
		onclick={() => (singleUuid = generateUUID())}
	>
		<i>refresh</i>
	</button>
</div>

<section>
	<h2>まとめて生成</h2>
	<form
		class="row"
		onsubmit={(e) => {
			e.preventDefault();
			multipleUuids = generateMultipleUUIDs(multipleCount);
		}}
	>
		<div class="field border small">
			<input
				type="number"
				aria-label="生成する個数"
				bind:value={multipleCount}
				min="1"
				max={MAX_COUNT}
				required
			/>
		</div>
		<button type="submit">生成</button>
	</form>
	<ol>
		{#each multipleUuids as uuid, index (uuid)}
			<li class="row">
				<span class="index" aria-hidden="true">{index + 1}</span>
				<code class="max">{uuid}</code>
				<CopyButton text={uuid} target={`${index + 1} 番目の UUID`} />
			</li>
		{/each}
	</ol>
</section>

<section>
	<h2>検証</h2>
	<div class="field border" class:invalid={isValid === false}>
		<input
			type="text"
			aria-label="検証する UUID"
			placeholder="00000000-0000-4000-8000-000000000000"
			bind:value={validationInput}
			aria-invalid={isValid === false ? 'true' : undefined}
			aria-describedby="validation-result"
		/>
		<output id="validation-result" class:invalid={isValid === false}>
			{#if isValid !== null}
				{isValid ? 'UUID として正しい形式です' : 'UUID として正しくない形式です'}
			{/if}
		</output>
	</div>
</section>

<style>
	section {
		margin-block-start: 2rem;
	}

	code {
		background: none;
		font-family: monospace;
		white-space: normal;
		word-break: break-all;
	}

	.single {
		padding: 0.5rem 0.5rem 0.5rem 1.5rem;
		border-radius: 1rem;
		background-color: var(--surface-container);
	}

	.single code {
		font-size: 1.25rem;
		line-height: 2rem;
	}

	.field.small {
		inline-size: 8rem;
	}

	ol {
		list-style: none;
		margin-block-start: 1rem;
	}

	.index {
		min-inline-size: 2rem;
		text-align: end;
		color: var(--on-surface-variant);
		font-variant-numeric: tabular-nums;
	}

	input[type='text'] {
		font-family: monospace;
	}
</style>
