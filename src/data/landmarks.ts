import anajauanPhoto from "../pages/images/anajauan-turtle-island.jpg";
import campomanesBayPhoto from "../pages/images/campomanes-bay.jpg";
import mamaraCavePhoto from "../pages/images/mamara-cave.jpg";
import puntaBalloPhoto from "../pages/images/punta-ballo-beach.jpg";
import sugarBeachPhoto from "../pages/images/sugar-beach.jpg";
import tinagongDagatPhoto from "../pages/images/tinagong-dagat.jpg";

const tourismListing = "https://www.tourism.gov.ph/sports/venues/campomanes-bay";

export interface Landmark {
	name: string;
	category: string;
	location: string;
	description: string;
	imageSrc: string;
	imageAlt: string;
	mapUrl: string;
	sourceUrl?: string;
}

const mapSearch = (place: string) =>
	`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place}, Sipalay City, Negros Occidental, Philippines`)}`;

export const landmarks: Landmark[] = [
	{
		name: "Mamara Cave",
		category: "Limestone cave",
		location: "Barangay Mambaroto, inland from Sipalay City proper.",
		description: "A limestone cave with stalactites and other rock formations. Water levels can change with the season, so arrange local guidance and check conditions before entering.",
		imageSrc: mamaraCavePhoto.src,
		imageAlt: "The limestone entrance to Mamara Cave, framed by ferns and native plants",
		mapUrl: mapSearch("Mamara Cave"),
		sourceUrl: "https://www.tripadvisor.com.ph/Attraction_Review-g651660-d4002554-Reviews-Mamara_Cave-Sipalay_Negros_Occidental_Negros_Island_Visayas.html",
	},
	{
		name: "Sipalay City Hall Park",
		category: "Civic landmark",
		location: "Sipalay City proper.",
		description: "A public green space and gathering place in the city center. Check local guidance for current access and events.",
		imageSrc: "https://www.tourism.gov.ph/sports/_next/image?url=%2Fsports%2Fapi%2Fmedia%2Ffile%2FSipalay_4.png&w=1200&q=75",
		imageAlt: "Sipalay City Hall Park, pictured in Department of Tourism material.",
		mapUrl: mapSearch("Sipalay City Hall Park"),
		sourceUrl: tourismListing,
	},
	{
		name: "Tinagong Dagat",
		category: "Islets & lagoon",
		location: "Sitio Latasan, Barangay 4, Sipalay City.",
		description: "A sheltered landscape of small green islets, bridges, and calm water. Confirm current access and visitor arrangements with the resort before traveling.",
		imageSrc: tinagongDagatPhoto.src,
		imageAlt: "Aerial view of Tinagong Dagat's small green islands and shallow water",
		mapUrl: mapSearch("Tinagong Dagat Sipalay"),
		sourceUrl: "https://www.tripzilla.ph/tinagong-dagat-negros-occidental/11517",
	},
	{
		name: "Anajauan (Turtle) Island",
		category: "Island & reef",
		location: "Off Sipalay's Cartagena coast; visitors reach the island by boat.",
		description: "A small island reached by boat from Cartagena. Its shallow wreck and reef areas are best explored with local guidance and care for marine life.",
		imageSrc: anajauanPhoto.src,
		imageAlt: "A snorkeler passes through the coral-covered wreckage near Anajauan Island",
		mapUrl: mapSearch("Anajauan Turtle Island Sipalay"),
		sourceUrl: "https://www.tripadvisor.in/Attraction_Review-g651660-d3864899-Reviews-Anajauan_Turtle_Island-Sipalay_Negros_Occidental_Negros_Island_Visayas.html",
	},
	{
		name: "Campomanes Bay",
		category: "Bay & marine life",
		location: "Barangay Maricalum on the southern Sipalay coast, within the Campomanes-Ballo Marine Reserve.",
		description: "A sheltered coastal bay known for marine scenery and nearby dive sites. Follow local guidance for boat trips and water activities.",
		imageSrc: campomanesBayPhoto.src,
		imageAlt: "A local outrigger boat on the calm water of Campomanes Bay",
		mapUrl: mapSearch("Campomanes Bay"),
		sourceUrl: tourismListing,
	},
	{
		name: "Sugar Beach",
		category: "Coastal landmark",
		location: "Barangay Nauhang (Langub side), northern Sipalay City.",
		description: "A long, light-brown shoreline backed by palms and forested hills. Check the current beach access route and sea conditions with local hosts.",
		imageSrc: sugarBeachPhoto.src,
		imageAlt: "Aerial view of Sugar Beach and its long sandy shoreline in Sipalay",
		mapUrl: mapSearch("Sugar Beach"),
		sourceUrl: "https://www.pna.gov.ph/articles/1147646",
	},
	{
		name: "Punta Ballo Beach",
		category: "Beach & diving",
		location: "Barangay 4, southwest coast of Sipalay City.",
		description: "A palm-lined beach on Sipalay's southwest coast, with shallow water and boat access to nearby dive areas. Check local conditions before swimming or snorkeling.",
		imageSrc: puntaBalloPhoto.src,
		imageAlt: "Aerial view of the sandy, forest-backed shore at Punta Ballo Beach",
		mapUrl: mapSearch("Punta Ballo Beach"),
		sourceUrl: "https://negrosnowdaily.com/coastal-cleanup-in-sipalay/",
	},
];
