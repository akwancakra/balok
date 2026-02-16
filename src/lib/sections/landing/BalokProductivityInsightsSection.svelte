<script lang="ts">
    import ArrowUpIcon from "@lucide/svelte/icons/arrow-up";
    import CheckIcon from "@lucide/svelte/icons/check";
    import EllipsisIcon from "@lucide/svelte/icons/ellipsis";
    import { countUp } from "$lib/actions/count-up";
    import { revealOnce } from "$lib/actions/reveal-once";
</script>

<section class="py-24 bg-muted/35 relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="flex flex-col lg:flex-row items-center gap-16">
            <div class="reveal-on-load lg:w-1/2" style="--reveal-delay: 60ms;" use:revealOnce>
                <span class="text-primary text-xs font-bold tracking-wider border border-primary/20 px-3 py-1 rounded-full bg-primary/5">Balok</span>
                <h2 class="mt-4 text-3xl md:text-5xl font-display font-bold leading-tight text-foreground">Productivity Insights &amp; Team Analytics</h2>
                <p class="mt-6 text-muted-foreground leading-relaxed">
                Measure output, focus, and delivery velocity to understand how your team is performing and where AI can unlock more value.
                </p>
                <ul class="mt-8 space-y-4">
                <li class="flex items-center gap-3">
                    <CheckIcon class="size-4 text-primary" />
                    <span class="text-sm text-muted-foreground">Track weekly throughput trends.</span>
                </li>
                <li class="flex items-center gap-3">
                    <CheckIcon class="size-4 text-primary" />
                    <span class="text-sm text-muted-foreground">Spot bottlenecks before they slow delivery.</span>
                </li>
                </ul>
                <button class="mt-10 bg-primary hover:opacity-90 text-primary-foreground font-semibold px-8 py-3 rounded-full transition-all shadow-[0_0_20px_rgba(255,107,74,0.3)]">
                Start Free
                </button>
            </div>
            <div class="reveal-on-load lg:w-1/2 w-full" style="--reveal-delay: 160ms;" use:revealOnce>
                <div class="relative bg-card border border-border rounded-3xl p-6 shadow-2xl overflow-hidden group">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="text-lg font-medium text-foreground">Workspace Stats</h3>
                    <button class="p-2 hover:bg-muted rounded-full text-muted-foreground">
                        <EllipsisIcon class="size-4" />
                    </button>
                </div>
                <div class="h-64 w-full relative">
                    <div class="absolute inset-0 flex flex-col justify-between text-xs text-muted-foreground/70 font-mono pointer-events-none">
                        <span>60</span>
                        <span>30</span>
                        <span>15</span>
                        <span>10</span>
                    </div>
                    <svg class="absolute inset-0 w-full h-full pt-2 pl-6" preserveAspectRatio="none" viewBox="0 0 400 200">
                        <defs>
                            <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stop-color="#FF6B4A" stop-opacity="0.2"></stop>
                            <stop offset="100%" stop-color="#FF6B4A" stop-opacity="0"></stop>
                            </linearGradient>
                        </defs>
                        <path d="M0,150 Q40,160 80,140 T160,150 T240,100 T320,60 T400,80" fill="url(#chartGradient)" stroke="none"></path>
                        <path class="chart-line drop-shadow-[0_0_8px_rgba(255,107,74,0.8)]" d="M0,150 Q40,160 80,140 T160,150 T240,100 T320,60 T400,80" fill="none" stroke="#FF6B4A" stroke-width="2"></path>
                        <path d="M0,180 Q60,170 120,160 T220,170 T300,140 T400,120" fill="none" stroke="currentColor" stroke-dasharray="4,4" stroke-opacity="0.2" stroke-width="1" class="text-foreground"></path>
                    </svg>
                </div>
                <div class="absolute bottom-6 left-6 bg-background/90 backdrop-blur-md border border-border p-4 rounded-xl shadow-lg w-48 animate-[bounce_3s_infinite]">
                    <div class="flex justify-between items-start">
                        <div>
                            <p class="text-xs text-muted-foreground uppercase font-bold tracking-wider">Weekly Output</p>
                            <p class="text-xl font-bold text-foreground mt-1">
								<span use:countUp={{ end: 1.89, decimals: 2, suffix: "K Tasks" }}>1.89K Tasks</span>
							</p>
                        </div>
                        <span class="bg-primary/20 text-primary text-xs px-1.5 py-0.5 rounded flex items-center">
                            <ArrowUpIcon class="mr-0.5 size-3" />
                            <span use:countUp={{ end: 4.5, decimals: 1, suffix: "%" }}>4.5%</span>
                        </span>
                    </div>
                    <div class="w-full h-1 bg-muted rounded-full mt-3 overflow-hidden">
                        <div class="w-2/3 h-full bg-primary rounded-full"></div>
                    </div>
                </div>
                </div>
            </div>
        </div>
    </div>
</section>
