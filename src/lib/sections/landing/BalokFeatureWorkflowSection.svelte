<script lang="ts">
import ArrowLeftRightIcon from "@lucide/svelte/icons/arrow-left-right";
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
				<div class="reveal-on-load group relative bg-card border border-border rounded-2xl p-5 hover:border-primary/50 transition-all duration-300 overflow-hidden" style="--reveal-delay: 120ms;" use:revealOnce>
					<div class="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-6">
						<UserPlusIcon class="size-5" />
					</div>
					<h3 class="text-xl font-display font-semibold mb-2 text-foreground">Start with AI brief</h3>
					<p class="text-sm text-muted-foreground mb-8">Generate a clear project brief with goals, owner, and first milestones.</p>
					<div class="rounded-lg border border-border bg-muted overflow-hidden">
						<img
							src="/images/components/landing-page-card-1.png"
							alt="AI-generated project brief preview with goals, milestones, and team collaborators"
							class="w-full h-auto object-cover"
							loading="lazy"
							decoding="async"
							width="1168"
							height="784"
						/>
					</div>
				</div>
				<div class="reveal-on-load group relative bg-card border border-border rounded-2xl p-5 hover:border-primary/50 transition-all duration-300" style="--reveal-delay: 200ms;" use:revealOnce>
					<div class="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-6">
						<WalletIcon class="size-5" />
					</div>
					<h3 class="text-xl font-display font-semibold mb-2 text-foreground">Map your tool stack</h3>
					<p class="text-sm text-muted-foreground mb-8">Visualize app connections so tasks, files, and updates stay centralized.</p>
					<div class="rounded-xl border border-border bg-muted overflow-hidden">
						<img
							src="/images/components/landing-page-card-2.png"
							alt="Connected tools list and hub diagram showing centralized integrations"
							class="w-full h-auto object-cover"
							loading="lazy"
							decoding="async"
							width="1168"
							height="784"
						/>
					</div>
				</div>
				<div class="reveal-on-load group relative bg-card border border-border rounded-2xl p-5 hover:border-primary/50 transition-all duration-300" style="--reveal-delay: 280ms;" use:revealOnce>
					<div class="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-6">
						<ArrowLeftRightIcon class="size-5" />
					</div>
					<h3 class="text-xl font-display font-semibold mb-2 text-foreground">Run with autopilot rules</h3>
					<p class="text-sm text-muted-foreground mb-8">Trigger repeatable actions when status, owners, or deadlines change.</p>
					<div class="rounded-xl border border-border bg-muted overflow-hidden">
						<img
							src="/images/components/landing-page-card-3.png"
							alt="Automation rules: trigger, action, and result steps in a workflow"
							class="w-full h-auto object-cover"
							loading="lazy"
							decoding="async"
							width="1168"
							height="784"
						/>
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
