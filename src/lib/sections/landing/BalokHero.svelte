<script lang="ts">
	import PlayCircleIcon from "@lucide/svelte/icons/play-circle";
	import RocketIcon from "@lucide/svelte/icons/rocket";
	import Marquee from '$lib/components/Marquee.svelte';
	import ShinyText from '$lib/components/ShinyText.svelte';
	import { revealOnce } from "$lib/actions/reveal-once";
	
	const partnerLogos = [
		'/images/partners/partners (1).svg',
		'/images/partners/partners (2).svg',
		'/images/partners/partners (3).svg',
		'/images/partners/partners (4).svg',
		'/images/partners/partners (5).svg',
		'/images/partners/partners (6).svg',
		'/images/partners/partners (7).svg',
		'/images/partners/partners (8).svg',
		'/images/partners/partners (9).svg',
		'/images/partners/partners (10).svg',
		'/images/partners/partners (11).svg'
	];
</script>

<div class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
	<img
		alt=""
		aria-hidden="true"
		class="absolute -top-36 left-[-320px] w-[980px] max-w-none pointer-events-none select-none opacity-60 md:opacity-70 dark:opacity-55 z-0"
		draggable="false"
		src="/images/ray-light.png"
		/>
	<div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle,rgba(148,163,184,0.22)_0%,rgba(148,163,184,0.08)_35%,rgba(148,163,184,0)_70%)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.04)_35%,rgba(255,255,255,0)_70%)] pointer-events-none opacity-60"></div>
	<div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
		<div class="reveal-on-load inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-muted/70 border border-border/70 mb-8 backdrop-blur-sm" style="--reveal-delay: 60ms;" use:revealOnce>
			<span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
			<ShinyText class="text-xs font-medium text-muted-foreground/80 tracking-wide" shimmerWidth={90} speed={5.5}>
				AI Productivity for Modern Teams
			</ShinyText>
		</div>
		<h1 class="reveal-on-load text-5xl md:text-7xl font-display font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-slate-900 via-slate-700 to-slate-500 dark:from-white dark:via-gray-200 dark:to-gray-500" style="--reveal-delay: 140ms;" use:revealOnce>
			Do More Deep Work <br class="hidden md:block"/>
			with Balok AI
		</h1>
		<p class="reveal-on-load mt-4 max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed" style="--reveal-delay: 220ms;" use:revealOnce>
			Balok helps your team capture ideas, organize notes, and automate recurring tasks in one focused workspace. Ship better work faster with AI that stays in your flow.
		</p>
		<div class="reveal-on-load mt-10 flex flex-col sm:flex-row justify-center gap-4" style="--reveal-delay: 300ms;" use:revealOnce>
			<a class="inline-flex items-center justify-center gap-2 bg-primary hover:opacity-90 text-primary-foreground font-semibold px-7 py-3 rounded-full text-sm transition-all shadow-[0_0_20px_rgba(255,107,74,0.3)]" href="/">
				<RocketIcon class="size-4" />
				Start Free
			</a>
			<a class="inline-flex items-center justify-center gap-2 border border-border hover:border-primary hover:text-primary text-foreground font-semibold px-7 py-3 rounded-full text-sm transition-all" href="/">
				<PlayCircleIcon class="size-4" />
				View Demo
			</a>
		</div>
		<div class="mt-20 mb-5 w-full h-[1px] bg-gradient-to-r from-transparent via-border/80 to-transparent"></div>
		<div class="reveal-on-load" style="--reveal-delay: 380ms;" use:revealOnce>
			<Marquee class="[--duration:35s] [--gap:2rem] md:[--gap:2.5rem]" pauseOnHover={true} repeat={3}>
				{#each partnerLogos as logo, index}
				<img alt={`Partner logo ${index + 1}`} class="h-7 md:h-8 w-auto object-contain grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-300" draggable="false" loading="lazy" src={logo}/>
				{/each}
			</Marquee>
		</div>
		<div class="mt-5 mb-20 w-full h-[1px] bg-gradient-to-r from-transparent via-border/80 to-transparent"></div>
	</div>
</div>
