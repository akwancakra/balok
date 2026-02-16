<script lang="ts">
	import ChevronLeftIcon from "@lucide/svelte/icons/chevron-left";
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
	import { onDestroy, onMount } from "svelte";
	import { revealOnce } from "$lib/actions/reveal-once";

	type Article = {
		tag: string;
		tagClass: string;
		title: string;
		alt: string;
		image: string;
	};

	const articles: Article[] = [
		{
			tag: "Team Productivity",
			tagClass: "text-blue-400 bg-blue-400/10",
			title: "How high-performing teams use AI to plan and execute weekly goals",
			alt: "Team planning workflow",
			image: "/images/articles/team-productivity-ai-goals.png"
		},
		{
			tag: "AI Operations",
			tagClass: "text-primary bg-primary/10",
			title: "Designing AI workflows that reduce context switching across tools",
			alt: "Performance dashboard interface",
			image: "/images/articles/ai-operations-context-switching.png"
		},
		{
			tag: "Execution Culture",
			tagClass: "text-purple-400 bg-purple-400/10",
			title: "Simple operating systems that help teams ship consistently",
			alt: "Workspace setup for focused work",
			image: "/images/articles/execution-culture-consistency.png"
		},
		{
			tag: "Knowledge Systems",
			tagClass: "text-emerald-400 bg-emerald-400/10",
			title: "Building internal knowledge hubs your team will actually use",
			alt: "Knowledge management board",
			image: "/images/articles/knowledge-systems-hub.png"
		},
		{
			tag: "Leadership",
			tagClass: "text-amber-400 bg-amber-400/10",
			title: "Weekly leadership rituals that keep teams aligned and accountable",
			alt: "Leadership sync meeting",
			image: "/images/articles/leadership-weekly-rituals.png"
		},
		{
			tag: "Automation",
			tagClass: "text-cyan-400 bg-cyan-400/10",
			title: "Seven automations that save PM teams hours every week",
			alt: "Automation workflow map",
			image: "/images/articles/automation-pm-workflows.png"
		},
		{
			tag: "Focus",
			tagClass: "text-rose-400 bg-rose-400/10",
			title: "How to design a no-meeting workflow for deep work blocks",
			alt: "Focused work setup",
			image: "/images/articles/focus-no-meeting-deep-work.png"
		}
	];

	const cardsPerSlide = 3;
	const slides: Article[][] = [];
	for (let i = 0; i < articles.length; i += cardsPerSlide) {
		slides.push(articles.slice(i, i + cardsPerSlide));
	}

	let currentPage = 0;
	$: pageCount = slides.length;
	let isPaused = false;
	let autoplayId: ReturnType<typeof setInterval> | null = null;

	const goPrev = () => {
		currentPage = currentPage <= 0 ? pageCount - 1 : currentPage - 1;
	};

	const goNext = () => {
		currentPage = currentPage >= pageCount - 1 ? 0 : currentPage + 1;
	};

	onMount(() => {
		autoplayId = setInterval(() => {
			if (!isPaused) goNext();
		}, 4500);
	});

	onDestroy(() => {
		if (autoplayId) clearInterval(autoplayId);
	});
</script>

<section class="py-24 bg-muted/35">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="reveal-on-load text-center mb-12" style="--reveal-delay: 50ms;" use:revealOnce>
			<span class="text-xs font-medium bg-muted px-3 py-1 rounded-full text-muted-foreground">Insights</span>
			<h2 class="mt-4 text-3xl md:text-5xl font-display font-bold text-foreground">Latest Productivity Articles</h2>
			<p class="mt-4 text-muted-foreground">Explore practical playbooks, AI workflows, and team habits that improve execution.</p>
		</div>

		<div class="reveal-on-load flex items-center justify-end gap-3 mb-6" style="--reveal-delay: 120ms;" use:revealOnce>
			<button aria-label="Previous articles" class="inline-flex items-center justify-center size-9 rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors" onclick={goPrev} type="button">
				<ChevronLeftIcon class="size-4" />
			</button>
			<button aria-label="Next articles" class="inline-flex items-center justify-center size-9 rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors" onclick={goNext} type="button">
				<ChevronRightIcon class="size-4" />
			</button>
		</div>

		<div
			aria-label="Productivity articles carousel"
			class="reveal-on-load overflow-hidden"
			style="--reveal-delay: 200ms;"
			onmouseenter={() => (isPaused = true)}
			onmouseleave={() => (isPaused = false)}
			role="region"
			use:revealOnce
		>
			<div
				class="flex transition-transform duration-500 ease-out"
				style={`transform: translateX(-${currentPage * 100}%);`}
			>
				{#each slides as slide}
					<div class="w-full shrink-0 px-1">
						<div class="grid grid-cols-3 gap-6">
							{#each slide as article}
								<article>
									<div class="group cursor-pointer">
										<div class="relative overflow-hidden rounded-xl h-48 mb-4">
											<img alt={article.alt} class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" draggable="false" src={article.image} />
											<div class="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
										</div>
										<span class={`text-xs font-bold px-2 py-0.5 rounded mb-2 inline-block ${article.tagClass}`}>{article.tag}</span>
										<h3 class="text-lg font-bold leading-snug text-foreground group-hover:text-primary transition-colors">{article.title}</h3>
									</div>
								</article>
							{/each}
						</div>
					</div>
				{/each}
			</div>
		</div>

		<div class="mt-8 flex items-center justify-center gap-2">
			{#each Array(pageCount) as _, index}
				<button
					aria-label={`Go to article slide ${index + 1}`}
					class={`h-2 rounded-full transition-all ${currentPage === index ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"}`}
					onclick={() => (currentPage = index)}
					type="button"
				></button>
			{/each}
		</div>
	</div>
</section>
