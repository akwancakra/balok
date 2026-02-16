<script lang="ts">
	import '../app.css';
	import { Toaster } from '$lib/components/ui/sonner';

	let { children } = $props();
</script>

<svelte:head>
	<title>Balok | Web3 Renewable Energy</title>
	<meta
		name="description"
		content="Balok landing page for blockchain-powered renewable energy token and analytics."
	/>
</svelte:head>

<Toaster richColors={true} />

{@render children?.()}
