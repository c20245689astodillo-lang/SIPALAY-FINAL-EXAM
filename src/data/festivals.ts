import barongoyFestivalPhoto from "../pages/images/barongoy-fishtival.jpg";
import burangoyFestivalPhoto from "../pages/images/burangoy-kite-festival.png";
import pasawayFestivalPhoto from "../pages/images/pasaway-handurawan-festival.png";
import sakaraFestivalPhoto from "../pages/images/sakara-festival-gil-montilla.jpg";

export interface Festival {
	name: string;
	season: string;
	location: string;
	description: string;
	imageSrc: string;
	imageAlt: string;
	sourceUrl?: string;
	sourceLabel?: string;
}

export const festivals: Festival[] = [
	{
		name: "Pasaway Handurawan Festival",
		season: "December 20",
		location: "Sipalay City Gym in the city proper was a recent dance-competition venue; check this year's program for current venues.",
		description: "Sipalay's founding celebration brings street and arena dance, colorful costumes, and local stories to the city. The festival is held around December 20.",
		imageSrc: pasawayFestivalPhoto.src,
		imageAlt: "Pasaway Handurawan dancers in bright yellow, green, and orange costumes",
		sourceUrl: "https://ldr.senate.gov.ph/executive-issuance/proclamation-no-746-s-2024",
		sourceLabel: "Founding-anniversary proclamation",
	},
	{
		name: "Burangoy Tourism Kite Festival",
		season: "Charter anniversary season",
		location: "Poblacion Beach, Barangay II, Sipalay City.",
		description: "Kite makers and flyers gather for displays and competitions with burador, or traditional kites. Check the city announcement for current dates and activities.",
		imageSrc: burangoyFestivalPhoto.src,
		imageAlt: "Colorful kites flying above the palm-lined coast during Sipalay's Burangoy Kite Festival",
		sourceUrl: "https://visayandailystar.com/kite-fest-and-fishtival-in-sipalay/",
		sourceLabel: "Kite festival venue and coverage",
	},
	{
		name: "Barongoy Fishtival",
		season: "Charter anniversary season",
		location: "Pana-on, Barangay II, Sipalay City.",
		description: "A coastal celebration centered on barongoy (flying fish) and the local fishing community. Recent programs included community grilling, boat races, and a fluvial parade.",
		imageSrc: barongoyFestivalPhoto.src,
		imageAlt: "Visitors grilling fish together during Sipalay's Barongoy Fishtival",
		sourceUrl: "https://visayandailystar.com/kite-fest-and-fishtival-in-sipalay/",
		sourceLabel: "Fishtival venue and coverage",
	},
	{
		name: "Sakara Festival",
		season: "Barangay fiesta",
		location: "Barangay Gil Montilla, Sipalay City. The 2023 dance competition featured groups from Purok Mani and Purok Saging.",
		description: "A barangay celebration featuring neighborhood dance performances. A recorded 2023 competition documents the festival in Gil Montilla; check with local organizers for current dates and activities.",
		imageSrc: sakaraFestivalPhoto.src,
		imageAlt: "Dance performance at Sakara Festival 2023 in Barangay Gil Montilla, Sipalay",
		sourceUrl: "https://www.youtube.com/watch?v=RsK6g6XNPHM",
		sourceLabel: "Watch the 2023 Sakara Festival performance",
	},
];
