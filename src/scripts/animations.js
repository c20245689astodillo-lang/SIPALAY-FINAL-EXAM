import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const progressBar = document.querySelector(".scroll-progress-bar");
const motion = gsap.matchMedia();
const isHomePage = document.body.dataset.page === "home";

motion.add("(prefers-reduced-motion: no-preference)", () => {
	const homeHero = isHomePage ? document.querySelector(".home-hero") : null;
	const pageHero = isHomePage ? null : document.querySelector(".page-hero");

	if (homeHero) {
		const introItems = gsap.utils.toArray([
			homeHero.querySelector(".hero-location"),
			homeHero.querySelector("h1"),
			homeHero.querySelector(".hero-tagline"),
			homeHero.querySelector(".button"),
		].filter(Boolean));

		if (introItems.length) {
			const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
			introItems.forEach((element, index) => {
				intro.from(element, {
					y: 24,
					autoAlpha: 0,
					duration: 0.72,
					clearProps: "all",
				}, index === 0 ? 0 : "-=0.42");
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
