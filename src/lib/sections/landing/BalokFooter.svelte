<script lang="ts">
import GithubIcon from "@lucide/svelte/icons/github";
import LinkedinIcon from "@lucide/svelte/icons/linkedin";
import MailIcon from "@lucide/svelte/icons/mail";
import { BalokLogoMark } from "$lib/components/brand";
import { revealOnce } from "$lib/actions/reveal-once";

	const currentYear = new Date().getFullYear();
</script>

<footer class="border-t border-border py-16 bg-background">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
			<div class="reveal-on-load col-span-2 md:col-span-2" style="--reveal-delay: 70ms;" use:revealOnce>
				<div class="flex items-center gap-2 mb-8">
				<div class="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground font-bold">
					<BalokLogoMark class="size-[18px]" />
				</div>
				<span class="font-display font-bold text-lg tracking-tight text-foreground">Balok</span>
				</div>
				<div class="flex gap-4">
				<a aria-label="GitHub" class="text-muted-foreground hover:text-primary transition-colors" href="https://github.com/akwancakra" rel="noopener noreferrer" target="_blank">
					<GithubIcon class="size-5" />
				</a>
				<a aria-label="LinkedIn" class="text-muted-foreground hover:text-primary transition-colors" href="https://www.linkedin.com/in/akwan-cakra-tajimalela" rel="noopener noreferrer" target="_blank">
					<LinkedinIcon class="size-5" />
				</a>
				<a aria-label="Email" class="text-muted-foreground hover:text-primary transition-colors" href="mailto:wanprojects20@gmail.com">
					<MailIcon class="size-5" />
				</a>
				</div>
			</div>
			<div class="reveal-on-load" style="--reveal-delay: 120ms;" use:revealOnce>
				<h4 class="font-bold text-xs uppercase mb-4 text-foreground">Product</h4>
				<ul class="space-y-2 text-sm text-muted-foreground">
				<li><a class="hover:text-primary" href="/">Features</a></li>
				<li><a class="hover:text-primary" href="/">Use Cases</a></li>
				<li><a class="hover:text-primary" href="/">Integrations</a></li>
				<li><a class="hover:text-primary" href="/">FAQ</a></li>
				<li><a class="hover:text-primary" href="/">Pricing</a></li>
				</ul>
			</div>
			<div class="reveal-on-load" style="--reveal-delay: 170ms;" use:revealOnce>
				<h4 class="font-bold text-sm uppercase mb-4 text-foreground">Company</h4>
				<ul class="space-y-2 text-sm text-muted-foreground">
				<li><a class="hover:text-primary" href="/">About</a></li>
				<li><a class="hover:text-primary" href="/">Customers</a></li>
				<li><a class="hover:text-primary" href="/">Careers</a></li>
				<li><a class="hover:text-primary" href="/">Our Vision</a></li>
				<li><a class="hover:text-primary" href="/">Press</a></li>
				<li><a class="hover:text-primary" href="/">Contact</a></li>
				</ul>
			</div>
			<div class="reveal-on-load" style="--reveal-delay: 220ms;" use:revealOnce>
				<h4 class="font-bold text-sm uppercase mb-4 text-foreground">Resources</h4>
				<ul class="space-y-2 text-sm text-muted-foreground">
				<li><a class="hover:text-primary" href="/">Guides</a></li>
				<li><a class="hover:text-primary" href="/">Community</a></li>
				<li><a class="hover:text-primary" href="/">Templates</a></li>
				<li><a class="hover:text-primary" href="/">Documentation</a></li>
				</ul>
			</div>
			<div class="reveal-on-load" style="--reveal-delay: 270ms;" use:revealOnce>
				<h4 class="font-bold text-sm uppercase mb-4 text-foreground">Legal</h4>
				<ul class="space-y-2 text-sm text-muted-foreground">
				<li><a class="hover:text-primary" href="/">Privacy</a></li>
				<li><a class="hover:text-primary" href="/">Terms</a></li>
				<li><a class="hover:text-primary" href="/">Security</a></li>
				</ul>
			</div>
		</div>
		<div class="reveal-on-load border-t border-border pt-8 text-center md:text-left" style="--reveal-delay: 320ms;" use:revealOnce>
			<p class="text-sm text-muted-foreground/80">&copy; {currentYear} Balok Inc. All rights reserved.</p>
			<p class="mt-2 text-xs text-muted-foreground">
				Built by
				<a class="font-medium text-foreground hover:text-primary transition-colors" href="https://github.com/akwancakra" rel="noopener noreferrer" target="_blank">Akwan Cakra Tajimalela</a>
			</p>
		</div>
	</div>
</footer>
