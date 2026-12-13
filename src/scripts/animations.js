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
			...homeHero.querySelectorAll(".hero-actions .button"),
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

	const cardGroupSelector = ".card-grid, .content-grid, .tip-grid, .info-grid";
	const groupedCards = new Set();

	gsap.utils.toArray(cardGroupSelector).forEach((group) => {
		const cards = Array.from(group.children);
		cards.forEach((card) => groupedCards.add(card));

		if (!cards.length) return;

		gsap.fromTo(
			cards,
			{ autoAlpha: 0, y: 30, scale: 0.975 },
			{
				autoAlpha: 1,
				y: 0,
				scale: 1,
				duration: 0.72,
				stagger: 0.12,
				ease: "power3.out",
				clearProps: "transform,opacity,visibility",
				scrollTrigger: {
					trigger: group,
					start: "top 86%",
					toggleActions: "play none none reverse",
					invalidateOnRefresh: true,
				},
			},
		);
	});

	gsap.utils.toArray(".reveal").filter((element) => !groupedCards.has(element)).forEach((element) => {
		gsap.fromTo(
			element,
			{ autoAlpha: 0, y: 24 },
			{
				autoAlpha: 1,
				y: 0,
				duration: 0.62,
				ease: "power2.out",
				clearProps: "transform,opacity,visibility",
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

const coastalMotion = gsap.matchMedia();

function addCoastalParallax(query, scale, yPercent) {
	coastalMotion.add(query, () => {
		gsap.utils.toArray(".home-hero").forEach((hero) => {
			const photos = gsap.utils.toArray(hero.querySelectorAll(".home-hero-photo"));
			if (!photos.length) return;

			gsap.to(photos, {
				scale,
				yPercent,
				ease: "none",
				scrollTrigger: {
					trigger: hero,
					start: "top top",
					end: "bottom top",
					scrub: 0.8,
					invalidateOnRefresh: true,
				},
			});
		});
	});
}

addCoastalParallax("(prefers-reduced-motion: no-preference) and (min-width: 761px)", 1.08, 4);
addCoastalParallax("(prefers-reduced-motion: no-preference) and (max-width: 760px)", 1.035, 2.5);

coastalMotion.add("(prefers-reduced-motion: no-preference)", () => {
	gsap.utils.toArray(".card-image img").forEach((image) => {
		const card = image.closest(".content-card");

		gsap.fromTo(
			image,
			{ scale: 1.08 },
			{
				scale: 1,
				duration: 0.95,
				ease: "power2.out",
				clearProps: "transform",
				scrollTrigger: {
					trigger: card || image,
					start: "top 86%",
					toggleActions: "play none none reverse",
					invalidateOnRefresh: true,
				},
			},
		);
	});
});
