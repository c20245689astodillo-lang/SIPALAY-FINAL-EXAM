import { festivals } from "./festivals";
import { landmarks } from "./landmarks";

export const featuredHighlights = [
	{
		kind: "Coastal landmark",
		title: landmarks[0].name,
		text: "A west-facing shoreline in Barangay Nauhang. Confirm the route to your accommodation before you set out.",
		imageSrc: landmarks[0].imageSrc,
		imageAlt: landmarks[0].imageAlt,
		href: "/landmarks/",
		linkText: "Explore the coast",
	},
	{
		kind: "Nature & seascape",
		title: landmarks[1].name,
		text: "A sheltered bay on Sipalay's south coast. Ask local operators about current boat, dive, and sea conditions.",
		imageSrc: landmarks[1].imageSrc,
		imageAlt: landmarks[1].imageAlt,
		href: "/landmarks/",
		linkText: "Explore the bay",
	},
	{
		kind: "Local celebration",
		title: festivals[0].name,
		text: "A celebration of Sipalay's history, held around December 20. Check the current city program before booking.",
		imageSrc: festivals[0].imageSrc,
		imageAlt: festivals[0].imageAlt,
		href: "/festivals/",
		linkText: "See festival details",
	},
];
