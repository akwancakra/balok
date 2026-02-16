<script lang="ts">
import ArrowLeftRightIcon from "@lucide/svelte/icons/arrow-left-right";
import PlusIcon from "@lucide/svelte/icons/plus";
import UserPlusIcon from "@lucide/svelte/icons/user-plus";
import WalletIcon from "@lucide/svelte/icons/wallet";
import { revealOnce } from "$lib/actions/reveal-once";
import {
	BalokIconAccess,
	BalokIconAutomation,
	BalokIconFocus,
	BalokIconOnboarding
} from "$lib/components/brand";
</script>

<section class="py-24 relative bg-background">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div>
			<div class="reveal-on-load text-center mb-16" style="--reveal-delay: 40ms;" use:revealOnce>
				<span class="text-primary text-xs font-bold tracking-wider border border-primary/20 px-3 py-1 rounded-full bg-primary/5">Balok AI</span>
				<h2 class="mt-4 text-3xl md:text-5xl font-display font-bold text-foreground">Run your work with AI support</h2>
				<p class="mt-4 text-muted-foreground max-w-2xl mx-auto">
					Plan, write, and execute faster with a workspace built for teams that need clarity, momentum, and consistent output.
				</p>
			</div>
			<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
				<div class="reveal-on-load group relative bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 overflow-hidden" style="--reveal-delay: 120ms;" use:revealOnce>
					<div class="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-6">
					<UserPlusIcon class="size-5" />
					</div>
					<h3 class="text-xl font-display font-semibold mb-2 text-foreground">Start with AI brief</h3>
					<p class="text-sm text-muted-foreground mb-8">Generate a clear project brief with goals, owner, and first milestones.</p>
					<div class="rounded-lg border border-border bg-muted p-4 space-y-3">
					<div class="flex items-center justify-between">
						<div class="h-2 w-2/5 rounded bg-muted-foreground/30"></div>
						<span class="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">Draft ready</span>
					</div>
					<div class="rounded-md border border-border bg-background p-3 space-y-2">
						<div class="h-2 w-3/4 rounded bg-muted-foreground/30"></div>
						<div class="h-2 w-1/2 rounded bg-muted-foreground/20"></div>
						<div class="h-2 w-2/3 rounded bg-muted-foreground/25"></div>
					</div>
					<div class="flex items-center gap-2">
						<div class="w-6 h-6 rounded-full bg-primary/25"></div>
						<div class="w-6 h-6 rounded-full bg-muted-foreground/30"></div>
						<div class="w-6 h-6 rounded-full bg-muted-foreground/20"></div>
						<div class="ml-auto text-xs text-muted-foreground">3 collaborators</div>
					</div>
					</div>
				</div>
				<div class="reveal-on-load group relative bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300" style="--reveal-delay: 200ms;" use:revealOnce>
					<div class="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-6">
					<WalletIcon class="size-5" />
					</div>
					<h3 class="text-xl font-display font-semibold mb-2 text-foreground">Map your tool stack</h3>
					<p class="text-sm text-muted-foreground mb-8">Visualize app connections so tasks, files, and updates stay centralized.</p>
					<div class="h-36 rounded-xl border border-border bg-muted p-3">
						<div class="h-full grid grid-cols-[1fr_110px] gap-3">
							<div class="space-y-2">
								<div class="rounded-md border border-border bg-background px-2 py-1.5 flex items-center gap-2">
									<div class="w-2 h-2 rounded-full bg-primary"></div>
									<div class="h-1.5 w-14 rounded bg-muted-foreground/25"></div>
									<div class="ml-auto text-xs text-muted-foreground">Synced</div>
								</div>
								<div class="rounded-md border border-border bg-background px-2 py-1.5 flex items-center gap-2 opacity-90">
									<div class="w-2 h-2 rounded-full bg-muted-foreground/60"></div>
									<div class="h-1.5 w-12 rounded bg-muted-foreground/20"></div>
									<div class="ml-auto text-xs text-muted-foreground">Live</div>
								</div>
								<div class="rounded-md border border-border bg-background px-2 py-1.5 flex items-center gap-2 opacity-80">
									<div class="w-2 h-2 rounded-full bg-muted-foreground/60"></div>
									<div class="h-1.5 w-16 rounded bg-muted-foreground/20"></div>
									<div class="ml-auto text-xs text-muted-foreground">2-way</div>
								</div>
								<div class="pt-1 text-xs text-muted-foreground">5 tools connected</div>
							</div>

							<div class="relative rounded-lg border border-border bg-background overflow-hidden">
								<div class="absolute inset-0 flex items-center justify-center">
									<div class="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary">
										<PlusIcon class="size-3.5" />
									</div>
								</div>
								<div class="absolute top-2 left-2 w-4 h-4 rounded bg-muted border border-border"></div>
								<div class="absolute top-2 right-2 w-5 h-3 rounded-full bg-muted border border-border"></div>
								<div class="absolute bottom-2 left-2 w-4 h-4 rounded-full bg-muted border border-border"></div>
								<div class="absolute bottom-2 right-2 w-5 h-3 rounded bg-muted border border-border"></div>
								<div class="absolute top-5 left-6 w-8 h-px bg-border"></div>
								<div class="absolute top-5 right-6 w-8 h-px bg-border"></div>
								<div class="absolute bottom-5 left-6 w-8 h-px bg-border"></div>
								<div class="absolute bottom-5 right-6 w-8 h-px bg-border"></div>
							</div>
						</div>
					</div>
				</div>
				<div class="reveal-on-load group relative bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300" style="--reveal-delay: 280ms;" use:revealOnce>
					<div class="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-6">
					<ArrowLeftRightIcon class="size-5" />
					</div>
					<h3 class="text-xl font-display font-semibold mb-2 text-foreground">Run with autopilot rules</h3>
					<p class="text-sm text-muted-foreground mb-8">Trigger repeatable actions when status, owners, or deadlines change.</p>
					<div class="rounded-xl border border-border bg-muted p-3 space-y-2">
					<div class="flex items-center justify-between rounded-md border border-border bg-background px-3 py-2">
						<div class="flex items-center gap-2">
							<div class="w-2 h-2 rounded-full bg-primary"></div>
							<span class="text-xs">When task is approved</span>
						</div>
						<span class="text-xs text-muted-foreground">Trigger</span>
					</div>
					<div class="flex items-center justify-between rounded-md border border-border bg-background px-3 py-2">
						<span class="text-xs">Assign reviewer + notify team</span>
						<span class="text-xs text-muted-foreground">Action</span>
					</div>
					<div class="flex items-center justify-between rounded-md border border-border bg-background px-3 py-2 opacity-80">
						<span class="text-xs">Update roadmap progress</span>
						<span class="text-xs text-muted-foreground">Result</span>
					</div>
					</div>
				</div>
			</div>
		</div>
		<div class="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-12 border-t border-border">
			<div class="reveal-on-load flex gap-4" style="--reveal-delay: 80ms;" use:revealOnce>
				<div class="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground shrink-0">
					<BalokIconAccess class="size-5" />
				</div>
				<div>
					<h4 class="font-semibold text-sm mb-1 text-foreground">Secure Access Layers</h4>
					<p class="text-xs text-muted-foreground">Protect every workspace with role-based access, encryption, and clear audit visibility.</p>
				</div>
			</div>
			<div class="reveal-on-load flex gap-4" style="--reveal-delay: 140ms;" use:revealOnce>
				<div class="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground shrink-0">
					<BalokIconOnboarding class="size-5" />
				</div>
				<div>
					<h4 class="font-semibold text-sm mb-1 text-foreground">10-Minute Team Kickoff</h4>
					<p class="text-xs text-muted-foreground">Start new teams quickly using ready-made playbooks, ownership defaults, and onboarding prompts.</p>
				</div>
			</div>
			<div class="reveal-on-load flex gap-4" style="--reveal-delay: 200ms;" use:revealOnce>
				<div class="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground shrink-0">
					<BalokIconAutomation class="size-5" />
				</div>
				<div>
					<h4 class="font-semibold text-sm mb-1 text-foreground">Auto Handoff Engine</h4>
					<p class="text-xs text-muted-foreground">Move work across stages automatically with smart routing, status sync, and deadline nudges.</p>
				</div>
			</div>
			<div class="reveal-on-load flex gap-4" style="--reveal-delay: 260ms;" use:revealOnce>
				<div class="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground shrink-0">
					<BalokIconFocus class="size-5" />
				</div>
				<div>
					<h4 class="font-semibold text-sm mb-1 text-foreground">Priority-First Workspace</h4>
					<p class="text-xs text-muted-foreground">Surface what matters now, reduce visual clutter, and keep teams aligned on next actions.</p>
				</div>
			</div>
		</div>
	</div>
</section>
