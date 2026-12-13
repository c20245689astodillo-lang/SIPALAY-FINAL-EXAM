const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const slideDelay = reducedMotion ? 5000 : 2800;

function startSlideshow(frame) {
	const slides = Array.from(frame.querySelectorAll(".photo-slide"));
	if (slides.length < 2) return;

	let activeIndex = 0;
	const loadingSlides = new WeakMap();
	const failedSlides = new WeakSet();

	const loadSlide = (slide) => {
		if (slide.complete && slide.naturalWidth > 0) return Promise.resolve(true);

		const pending = loadingSlides.get(slide);
		if (pending) return pending;

		const loading = new Promise((resolve) => {
			slide.addEventListener("load", () => resolve(true), { once: true });
			slide.addEventListener("error", () => {
				failedSlides.add(slide);
				resolve(false);
			}, { once: true });
			if (!slide.getAttribute("src") && slide.dataset.src) {
				slide.src = slide.dataset.src;
			}
		});

		loadingSlides.set(slide, loading);
		return loading;
	};

	const preloadNextSlides = () => {
		let preloaded = 0;
		for (let offset = 1; offset < slides.length; offset += 1) {
			const nextIndex = (activeIndex + offset) % slides.length;
			if (!failedSlides.has(slides[nextIndex])) {
				void loadSlide(slides[nextIndex]);
				preloaded += 1;
				if (preloaded === 2) return;
			}
		}
	};

	const advanceSlide = async () => {
		for (let offset = 1; offset < slides.length; offset += 1) {
			const nextIndex = (activeIndex + offset) % slides.length;
			const nextSlide = slides[nextIndex];
			if (failedSlides.has(nextSlide)) continue;

			if (await loadSlide(nextSlide)) {
				slides[activeIndex].classList.remove("is-active");
				slides[activeIndex].setAttribute("aria-hidden", "true");
				nextSlide.classList.add("is-active");
				nextSlide.removeAttribute("aria-hidden");
				activeIndex = nextIndex;
				break;
			}
		}

		preloadNextSlides();
		window.setTimeout(advanceSlide, slideDelay);
	};

	preloadNextSlides();
	window.setTimeout(advanceSlide, slideDelay);
}

document.querySelectorAll("[data-photo-slideshow]").forEach(startSlideshow);
