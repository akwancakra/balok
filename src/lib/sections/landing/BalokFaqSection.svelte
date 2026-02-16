<script lang="ts">
	import {
		Accordion,
		AccordionContent,
		AccordionItem,
		AccordionTrigger
	} from '$lib/components/ui/accordion/index.ts';
	import { revealOnce } from "$lib/actions/reveal-once";

	const faqs = [
		{
			question: 'What does Balok AI help teams do?',
			answer:
				'Balok centralizes planning, notes, and execution so teams can move from idea to delivery with less context switching.'
		},
		{
			question: 'How quickly can we onboard our team?',
			answer:
				'Most teams can set up workspaces, invite collaborators, and start using core workflows in less than a day.'
		},
		{
			question: 'Which tools can Balok integrate with?',
			answer:
				'Balok is designed to connect with common productivity tools so your docs, tasks, and communication stay aligned.'
		},
		{
			question: 'Can we customize AI workflows for our process?',
			answer:
				'Yes. You can tailor prompts, automations, and workflow templates to match your team operations and standards.'
		},
		{
			question: 'How is our workspace data protected?',
			answer:
				'Access controls, encryption, and permission-based collaboration help keep your workspace secure.'
		},
		{
			question: 'What plans are available for growing teams?',
			answer:
				'Balok offers flexible plans so teams can start small and scale features, seats, and support as they grow.'
		}
	];
</script>

<section class="py-24 relative bg-background">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex flex-col lg:flex-row gap-16">
			<div class="reveal-on-load lg:w-2/3" style="--reveal-delay: 80ms;" use:revealOnce>
				<Accordion class="w-full space-y-3" collapsible={true} type="single" value="faq-1">
					{#each faqs as faq, index}
						<AccordionItem class="border border-border rounded-lg px-4 data-[state=open]:bg-muted/50 transition-colors" value={`faq-${index + 1}`}>
							<AccordionTrigger class="text-foreground hover:text-primary no-underline hover:no-underline py-5">
								{faq.question}
							</AccordionTrigger>
							<AccordionContent class="text-muted-foreground pb-5">
								{faq.answer}
							</AccordionContent>
						</AccordionItem>
					{/each}
				</Accordion>
			</div>
			<div class="reveal-on-load lg:w-1/3" style="--reveal-delay: 160ms;" use:revealOnce>
				<span class="text-xs font-medium bg-muted px-3 py-1 rounded-full text-muted-foreground">FAQ</span>
				<h2 class="mt-4 text-4xl md:text-5xl font-display font-bold text-foreground">Frequently Asked Questions</h2>
				<p class="mt-4 text-muted-foreground">Everything you need to know about Balok AI, from setup to security.</p>
			</div>
		</div>
	</div>
</section>
