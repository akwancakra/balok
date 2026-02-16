<script lang="ts">
	export let shimmerWidth: number = 100;
	export let speed: number = 5;

	let className: string = '';
	export { className as class };
</script>

<span
	class={`shiny-text relative inline-block bg-clip-text bg-no-repeat ${className}`}
	style={`--shiny-width: ${shimmerWidth}px; --shiny-speed: ${speed}s;`}
>
	<slot />
</span>

<style>
	.shiny-text {
		background-image: linear-gradient(
			to right,
			transparent,
			rgba(15, 23, 42, 0.75) 50%,
			transparent
		);
		background-size: var(--shiny-width) 100%;
		animation: shiny-text var(--shiny-speed) infinite ease-in-out;
	}

	:global(.dark) .shiny-text {
		background-image: linear-gradient(
			to right,
			transparent,
			rgba(255, 255, 255, 0.75) 50%,
			transparent
		);
	}

	@keyframes shiny-text {
		0% {
			background-position: calc(-100% - var(--shiny-width)) 0;
		}
		40% {
			background-position: calc(100% + var(--shiny-width)) 0;
		}
		100% {
			background-position: calc(100% + var(--shiny-width)) 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.shiny-text {
			animation: none;
		}
	}
</style>
