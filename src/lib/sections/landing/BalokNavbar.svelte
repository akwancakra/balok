<script lang="ts">
import MenuIcon from "@lucide/svelte/icons/menu";
import XIcon from "@lucide/svelte/icons/x";
import { BalokLogoMark } from "$lib/components/brand";
import { onMount } from "svelte";

	type NavItem = { label: string; href: string };

	const navItems: NavItem[] = [
		{ label: "Home", href: "/" },
		{ label: "Features", href: "/" },
		{ label: "Use Cases", href: "/" },
		{ label: "Resources", href: "/" }
	];

	let isScrolled = false;
	let isMobileMenuOpen = false;
	let isNavHidden = false;
	let lastScrollY = 0;

	const closeMobileMenu = () => {
		isMobileMenuOpen = false;
		isNavHidden = false;
	};

	const handleScroll = () => {
		const currentScrollY = window.scrollY;
		const delta = currentScrollY - lastScrollY;

		isScrolled = currentScrollY > 0;

		if (currentScrollY <= 0) {
			isNavHidden = false;
			lastScrollY = 0;
			return;
		}

		if (isMobileMenuOpen) {
			isNavHidden = false;
			lastScrollY = currentScrollY;
			return;
		}

		// Ignore tiny wheel/touch deltas so navbar does not flicker.
		if (Math.abs(delta) < 4) return;

		// Hide on downward scroll, show on upward scroll.
		isNavHidden = delta > 0;
		lastScrollY = currentScrollY;
	};

	const handleResize = () => {
		if (window.innerWidth >= 1024) {
			closeMobileMenu();
		}
	};

	const handleKeydown = (event: KeyboardEvent) => {
		if (event.key === "Escape") {
			closeMobileMenu();
		}
	};

	onMount(() => {
		handleScroll();
		window.addEventListener("scroll", handleScroll, { passive: true });
		window.addEventListener("resize", handleResize);
		window.addEventListener("keydown", handleKeydown);

		return () => {
			window.removeEventListener("scroll", handleScroll);
			window.removeEventListener("resize", handleResize);
			window.removeEventListener("keydown", handleKeydown);
		};
	});
</script>

<nav
	class={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
		isNavHidden ? "-translate-y-full" : "translate-y-0"
	} ${
		isScrolled || isMobileMenuOpen
			? "border-b border-border/70 bg-background/70 shadow-[0_10px_40px_-25px_rgba(15,23,42,0.35)] backdrop-blur-md"
			: "border-b border-transparent bg-transparent"
	}`}
>
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="flex h-20 items-center justify-between">
			<a class="flex flex-shrink-0 items-center gap-2" href="/">
				<div class="flex h-8 w-8 items-center justify-center rounded bg-primary font-bold text-primary-foreground">
					<BalokLogoMark class="size-[18px]" />
				</div>
				<span class="font-display text-xl font-bold tracking-tight">Balok</span>
			</a>

			<div class="hidden lg:block">
				<div class="ml-10 flex items-baseline space-x-8">
					{#each navItems as item}
						<a
							class="rounded-md px-3 py-2 text-sm font-medium text-foreground/90 transition-colors hover:text-primary"
							href={item.href}
						>
							{item.label}
						</a>
					{/each}
				</div>
			</div>

			<div class="hidden lg:block">
				<a
					class="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_0_15px_rgba(255,107,74,0.4)] transition-all hover:opacity-90 hover:shadow-[0_0_25px_rgba(255,107,74,0.6)]"
					href="/"
				>
					Start Free
				</a>
			</div>

			<div class="-mr-2 flex lg:hidden">
				<button
					aria-controls="mobile-menu-panel"
					aria-expanded={isMobileMenuOpen}
					class="inline-flex items-center justify-center rounded-md p-2 text-foreground/90 transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
					onclick={() => {
						isMobileMenuOpen = !isMobileMenuOpen;
						isNavHidden = false;
					}}
					type="button"
				>
					<span class="sr-only">{isMobileMenuOpen ? "Close main menu" : "Open main menu"}</span>
					{#if isMobileMenuOpen}
						<XIcon class="size-5" />
					{:else}
						<MenuIcon class="size-5" />
					{/if}
				</button>
			</div>
		</div>

		{#if isMobileMenuOpen}
			<div
				class="pb-4 lg:hidden"
				id="mobile-menu-panel"
			>
				<div class="rounded-2xl border border-border/80 bg-background/75 p-3 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.5)] backdrop-blur-xl">
					<div class="flex flex-col gap-1">
						{#each navItems as item}
							<a
								class="rounded-xl px-3 py-3 text-sm font-medium text-foreground/90 transition-colors hover:bg-muted hover:text-primary"
								href={item.href}
								onclick={closeMobileMenu}
							>
								{item.label}
							</a>
						{/each}
					</div>
					<a
						class="mt-3 flex w-full items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
						href="/"
						onclick={closeMobileMenu}
					>
						Start Free
					</a>
				</div>
			</div>
		{/if}
	</div>
</nav>

