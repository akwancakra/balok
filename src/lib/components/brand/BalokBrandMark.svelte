<script lang="ts">
	type Variant = 'ui-sm' | 'full';

	let {
		variant = 'ui-sm',
		class: className = ''
	}: {
		variant?: Variant;
		class?: string;
	} = $props();

	const src = $derived(
		variant === 'ui-sm' ? '/images/favicons/favicon-32x32.png' : '/images/icon.png'
	);
	const markSize = $derived(variant === 'ui-sm' ? 32 : undefined);
</script>

<img
	alt="Balok"
	class={className}
	src={src}
	width={markSize}
	height={markSize}
	decoding="async"
	loading="eager"
	draggable="false"
/>
