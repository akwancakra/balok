<script lang="ts">
	import { countUp } from "$lib/actions/count-up";
	import { revealOnce } from "$lib/actions/reveal-once";
</script>

<section class="py-24 relative bg-background">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col lg:flex-row-reverse items-center gap-16">
            <div class="reveal-on-load lg:w-1/2" style="--reveal-delay: 60ms;" use:revealOnce>
                <span class="text-primary text-xs font-bold tracking-wider border border-primary/20 px-3 py-1 rounded-full bg-primary/5">Balok</span>
                <h2 class="mt-4 text-3xl md:text-5xl font-display font-bold leading-tight text-foreground">Adoption &amp; Usage Distribution</h2>
                <p class="mt-6 text-muted-foreground leading-relaxed">
                Understand how teams use Balok across projects, automations, and active collaboration to plan your next growth stage.
                </p>
                <div class="grid grid-cols-2 gap-8 mt-10">
                <div>
                    <h3 class="text-4xl font-display font-bold text-primary">
						<span use:countUp={{ end: 6, suffix: "M+" }}>6M+</span>
					</h3>
                    <p class="text-sm text-muted-foreground mt-1">Actions Completed</p>
                </div>
                <div>
                    <h3 class="text-4xl font-display font-bold text-foreground">
						<span use:countUp={{ end: 2, suffix: "M+" }}>2M+</span>
					</h3>
                    <p class="text-sm text-muted-foreground mt-1">Automations Run</p>
                </div>
                </div>
            </div>
            <div class="reveal-on-load lg:w-1/2 w-full flex justify-center" style="--reveal-delay: 160ms;" use:revealOnce>
                <div class="relative w-80 h-80 lg:w-96 lg:h-96">
                <div class="absolute inset-0 rounded-full border border-border bg-card p-8 flex items-center justify-center shadow-2xl">
                    <svg class="w-full h-full -rotate-90 overflow-visible" viewBox="0 0 100 100">
                        <defs>
                            <filter id="balok-primary-glow" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">
                            <feDropShadow dx="0" dy="0" stdDeviation="2.5" flood-color="#FF6B4A" flood-opacity="0.45" />
                            </filter>
                        </defs>
                        <circle cx="50" cy="50" fill="transparent" r="40" stroke="#1e293b" stroke-width="10"></circle>
                        <circle cx="50" cy="50" fill="transparent" r="40" stroke="#FF6B4A" stroke-dasharray="180 251.2" stroke-dashoffset="0" stroke-width="10" filter="url(#balok-primary-glow)"></circle>
                        <circle cx="50" cy="50" fill="transparent" r="40" stroke="#64748b" stroke-dasharray="50 251.2" stroke-dashoffset="-185" stroke-width="10"></circle>
                    </svg>
                    <div class="absolute text-center">
                        <p class="text-3xl font-bold font-display">
							<span use:countUp={{ end: 6, suffix: "M+" }}>6M+</span>
						</p>
                        <p class="text-xs text-muted-foreground uppercase">Total Actions</p>
                    </div>
                    <div class="absolute top-10 left-0 bg-background px-2 py-1 rounded text-xs shadow-lg border border-border">
                        <span class="block font-bold" use:countUp={{ end: 2, suffix: "M+ Automations" }}>2M+ Automations</span>
                    </div>
                </div>
                <div class="absolute -bottom-10 left-1/2 -translate-x-1/2 flex gap-4 text-xs">
                    <div class="flex items-center gap-1">
                        <div class="w-2 h-2 rounded-full bg-primary"></div>
                        <span class="text-muted-foreground" use:countUp={{ end: 6, suffix: "M+" }}>6M+</span>
                    </div>
                    <div class="flex items-center gap-1">
                        <div class="w-2 h-2 rounded-full bg-secondary"></div>
                        <span class="text-muted-foreground" use:countUp={{ end: 2, suffix: "M+" }}>2M+</span>
                    </div>
                    <div class="flex items-center gap-1">
                        <div class="w-2 h-2 rounded-full bg-accent"></div>
                        <span class="text-muted-foreground" use:countUp={{ end: 1, suffix: "M+" }}>1M+</span>
                    </div>
                </div>
                </div>
            </div>
        </div>
    </div>
</section>
