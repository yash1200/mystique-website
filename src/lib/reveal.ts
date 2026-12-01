let io: IntersectionObserver | undefined;

/**
 * Fades a node in once it scrolls into view; pair with the `.reveal` styles in layout.css.
 * Nodes already on screen at mount are left alone, so without JS (or before hydration) nothing is hidden.
 */
export function reveal(node: HTMLElement, delay = 0) {
	if (node.getBoundingClientRect().top < innerHeight) return;
	io ??= new IntersectionObserver(
		(entries) => {
			for (const e of entries) {
				if (!e.isIntersecting) continue;
				e.target.classList.add('is-in');
				io?.unobserve(e.target);
			}
		},
		{ rootMargin: '0px 0px -8% 0px' }
	);
	node.classList.add('reveal');
	if (delay) node.style.transitionDelay = `${delay}ms`;
	io.observe(node);
	return { destroy: () => io?.unobserve(node) };
}
