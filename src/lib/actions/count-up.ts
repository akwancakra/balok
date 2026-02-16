type CountUpOptions = {
	start?: number;
	end: number;
	duration?: number;
	decimals?: number;
	prefix?: string;
	suffix?: string;
	once?: boolean;
	threshold?: number;
	rootMargin?: string;
};

const DEFAULTS: Required<Omit<CountUpOptions, "end">> = {
	start: 0,
	duration: 1200,
	decimals: 0,
	prefix: "",
	suffix: "",
	once: true,
	threshold: 0.25,
	rootMargin: "0px 0px -10% 0px"
};

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const formatValue = (value: number, decimals: number) =>
	value.toLocaleString(undefined, {
		minimumFractionDigits: decimals,
		maximumFractionDigits: decimals
	});

export function countUp(node: HTMLElement, options: CountUpOptions) {
	let config = { ...DEFAULTS, ...options };
	let frame: number | null = null;
	let started = false;
	let finished = false;
	let observer: IntersectionObserver | null = null;

	const render = (value: number) => {
		node.textContent = `${config.prefix}${formatValue(value, config.decimals)}${config.suffix}`;
	};

	const stop = () => {
		if (frame !== null) {
			cancelAnimationFrame(frame);
			frame = null;
		}
	};

	const complete = () => {
		render(config.end);
		finished = true;
	};

	const run = () => {
		if (started && config.once) return;
		started = true;

		const startTime = performance.now();
		const from = config.start;
		const delta = config.end - from;

		const tick = (now: number) => {
			const progress = Math.min((now - startTime) / config.duration, 1);
			const eased = easeOutCubic(progress);
			render(from + delta * eased);

			if (progress < 1) {
				frame = requestAnimationFrame(tick);
				return;
			}

			complete();
		};

		stop();
		frame = requestAnimationFrame(tick);
	};

	const shouldSkipAnimation =
		typeof window === "undefined" ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
		typeof IntersectionObserver === "undefined";

	if (shouldSkipAnimation) {
		complete();
		return;
	}

	render(config.start);

	observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				run();
				if (config.once && observer) {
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
		update(nextOptions: CountUpOptions) {
			config = { ...DEFAULTS, ...nextOptions };

			if (finished && config.once) {
				complete();
				return;
			}

			started = false;
			render(config.start);
		},
		destroy() {
			stop();
			observer?.disconnect();
		}
	};
}
