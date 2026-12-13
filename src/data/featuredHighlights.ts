import { festivals } from "./festivals";
import { landmarks } from "./landmarks";

const sugarBeach = landmarks.find(({ name }) => name === "Sugar Beach")!;
const campomanesBay = landmarks.find(({ name }) => name === "Campomanes Bay")!;

export const featuredHighlights = [
	{
		kind: "Coastal landmark",
		title: sugarBeach.name,
		text: "A west-facing shoreline in Barangay Nauhang. Confirm the route to your accommodation before you set out.",
		imageSrc: sugarBeach.imageSrc,
		imageAlt: sugarBeach.imageAlt,
		href: "/landmarks/",
		linkText: "Explore the coast",
	},
	{
		kind: "Nature & seascape",
		title: campomanesBay.name,
		text: "A sheltered bay on Sipalay's south coast. Ask local operators about current boat, dive, and sea conditions.",
		imageSrc: campomanesBay.imageSrc,
		imageAlt: campomanesBay.imageAlt,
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
