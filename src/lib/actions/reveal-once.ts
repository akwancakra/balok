type RevealOnceOptions = {
	threshold?: number;
	rootMargin?: string;
	once?: boolean;
};

const DEFAULT_OPTIONS: Required<RevealOnceOptions> = {
	threshold: 0.15,
	rootMargin: "0px 0px -10% 0px",
	once: true
};

export function revealOnce(node: HTMLElement, options: RevealOnceOptions = {}) {
	const config = { ...DEFAULT_OPTIONS, ...options };

	if (typeof window === "undefined") {
		return;
	}

	const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	if (reducedMotion || typeof IntersectionObserver === "undefined") {
		node.classList.add("is-visible");
		return;
	}

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;

				node.classList.add("is-visible");
				if (config.once) {
					observer.unobserve(node);
				}
			}
		},
		{
			threshold: config.threshold,
			rootMargin: config.rootMargin
		}
	);

	observer.observe(node);

	return {
		update(nextOptions: RevealOnceOptions = {}) {
			Object.assign(config, { ...DEFAULT_OPTIONS, ...nextOptions });
		},
		destroy() {
			observer.disconnect();
		}
	};
}
