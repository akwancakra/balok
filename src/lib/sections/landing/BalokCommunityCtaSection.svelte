<script lang="ts">
	import { revealOnce } from "$lib/actions/reveal-once";
	import { toast } from "svelte-sonner";

	let email = "";
	const communityAvatars = [
		"https://i.pravatar.cc/80?u=balok-user-1",
		"https://i.pravatar.cc/80?u=balok-user-2",
		"https://i.pravatar.cc/80?u=balok-user-3",
		"https://i.pravatar.cc/80?u=balok-user-4",
		"https://i.pravatar.cc/80?u=balok-user-5"
	];

	const submitEarlyAccess = (event: SubmitEvent) => {
		event.preventDefault();

		const normalizedEmail = email.trim();
		const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);
		if (!isValidEmail) {
			toast.error("Please enter a valid email address.");
			return;
		}

		toast.success("Thanks! You're on the early access list.");
		email = "";
	};
</script>

<section class="relative overflow-hidden bg-background py-32 md:py-36">
    <div class="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.18)_1px,transparent_1px)] bg-[size:40px_40px] opacity-25 pointer-events-none"></div>
    <div class="absolute inset-0 bg-radial-gradient from-white/10 to-transparent pointer-events-none"></div>
    <div class="absolute left-1/2 -translate-x-1/2 bottom-[-670px] w-[1200px] h-[1200px] rounded-full bg-[radial-gradient(circle,rgba(255,107,74,0.2)_0%,rgba(255,107,74,0.1)_35%,rgba(255,107,74,0.04)_55%,rgba(255,107,74,0)_75%)] pointer-events-none"></div>
    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="reveal-on-load text-4xl md:text-5xl font-display font-bold text-foreground mb-8" style="--reveal-delay: 80ms;" use:revealOnce>Join the Balok AI <br/> Community</h2>
        <form class="reveal-on-load max-w-md mx-auto flex gap-2" onsubmit={submitEarlyAccess} style="--reveal-delay: 170ms;" use:revealOnce>
            <input bind:value={email} class="flex-1 bg-background/70 border border-border rounded-lg px-4 py-2 text-sm text-foreground focus:ring-1 focus:ring-primary focus:border-primary outline-none placeholder:text-muted-foreground" placeholder="Your email" type="email"/>
            <button class="bg-primary text-primary-foreground font-bold px-6 py-2 rounded-lg text-sm hover:opacity-90 transition-colors" type="submit">Get Early Access</button>
        </form>
		<div class="reveal-on-load mt-4 flex items-center justify-center gap-3" style="--reveal-delay: 220ms;" use:revealOnce>
			<div class="flex -space-x-3">
				{#each communityAvatars as avatar, index}
					<img
						alt={`Community member ${index + 1}`}
						class="h-8 w-8 rounded-full border-2 border-background object-cover"
						draggable="false"
						loading="lazy"
						src={avatar}
					/>
				{/each}
			</div>
			<p class="text-xs text-muted-foreground">
				<span class="font-semibold text-foreground">2,184 people</span> joined early access this month
			</p>
		</div>
        <p class="reveal-on-load text-xs text-muted-foreground mt-3" style="--reveal-delay: 260ms;" use:revealOnce>No credit card required &bull; 7-day free trial</p>
    </div>
</section>
