import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const progressBar = document.querySelector(".scroll-progress-bar");
const motion = gsap.matchMedia();

motion.add("(prefers-reduced-motion: no-preference)", () => {
	const homeHero = document.querySelector(".home-hero:not(.page-hero)");
	const pageHero = document.querySelector(".page-hero");

	if (homeHero) {
		const introItems = gsap.utils.toArray([
			homeHero.querySelector(".hero-location"),
			homeHero.querySelector("h1"),
			homeHero.querySelector(".hero-tagline"),
			homeHero.querySelector(".button"),
		].filter(Boolean));

		if (introItems.length) {
			gsap.from(introItems, {
				y: 24,
				autoAlpha: 0,
				duration: 0.72,
				stagger: 0.12,
				ease: "power3.out",
				clearProps: "all",
			});
		}
	}

	if (pageHero) {
		const headerItems = gsap.utils.toArray([
			pageHero.querySelector(".hero-location"),
			pageHero.querySelector("h1"),
			pageHero.querySelector(".hero-tagline"),
		].filter(Boolean));

		if (headerItems.length) {
			gsap.from(headerItems, {
				y: 22,
				autoAlpha: 0,
				duration: 0.68,
				stagger: 0.11,
				ease: "power2.out",
				clearProps: "all",
			});
		}
	}

	gsap.utils.toArray(".reveal").forEach((element) => {
		gsap.fromTo(
			element,
			{ autoAlpha: 0, y: 24 },
			{
				autoAlpha: 1,
				y: 0,
				duration: 0.62,
				ease: "power2.out",
				scrollTrigger: {
					trigger: element,
					start: "top 88%",
					toggleActions: "play none none reverse",
					invalidateOnRefresh: true,
				},
			},
		);
	});

	if (progressBar) {
		gsap.fromTo(
			progressBar,
			{ scaleX: 0 },
			{
				scaleX: 1,
				ease: "none",
				scrollTrigger: {
					trigger: document.documentElement,
					start: "top top",
					end: "max",
					scrub: true,
					invalidateOnRefresh: true,
				},
			},
		);
	}

	requestAnimationFrame(() => ScrollTrigger.refresh());
});

motion.add("(prefers-reduced-motion: reduce)", () => {
	if (progressBar) gsap.set(progressBar, { scaleX: 0 });
});
