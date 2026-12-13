export interface HeritagePlace {
	name: string;
	category: string;
	location: string;
	description: string;
	imageSrc: string;
	imageAlt: string;
	mapUrl: string;
	sourceUrl: string;
}

const mapSearch = (place: string) =>
	`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place}, Sipalay City, Negros Occidental, Philippines`)}`;

export const heritagePlaces: HeritagePlace[] = [
	{
		name: "SS Panay Shipwreck Bell",
		category: "Wartime artifact",
		location: "Old Sipalay Municipal Building, now the city police station.",
		description: "Recovered from the SS Panay wreck near Sipalay, this bell preserves a local World War II story. Confirm visiting arrangements with the city before going.",
		imageSrc: "https://cmpg.upv.edu.ph/wp-content/uploads/2026/02/heritage-7893-1DpGEmRF2-bL7HHBXNMrAgfIOlMs58fYK.jpg",
		imageAlt: "The historic SS Panay shipwreck bell displayed in Sipalay.",
		mapUrl: mapSearch("Old Sipalay Municipal Building"),
		sourceUrl: "https://cmpg.upv.edu.ph/heritage/ss-panay-shipwreck-bell-of-sipalay/",
	},
	{
		name: "San Jose Maricalum Mining Site Ruins",
		category: "Copper-mining heritage",
		location: "Barangay San Jose, Sipalay City.",
		description: "Remnants of Sipalay's copper-mining history. This is an industrial site, not a developed visitor park; confirm permission and safe access locally, and obey posted restrictions.",
		imageSrc: "https://www.tourism.gov.ph/sports/_next/image?url=%2Fsports%2Fapi%2Fmedia%2Ffile%2FSipalay_3.JPG&w=1200&q=75",
		imageAlt: "Remains of the Maricalum mining site in Barangay San Jose, Sipalay.",
		mapUrl: mapSearch("San Jose Maricalum Mining Site Ruins"),
		sourceUrl: "https://www.tourism.gov.ph/sports/venues/campomanes-bay",
	},
];
