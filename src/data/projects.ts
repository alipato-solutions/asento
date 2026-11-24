import type { ImageMetadata } from 'astro';

import pngbCover from '../assets/images/projects/pngb-flagship/cover.jpg';
import pngbShowroom from '../assets/images/projects/pngb-flagship/showroom.jpg';
import pngbChandelier from '../assets/images/projects/pngb-flagship/chandelier.jpg';
import ballroomCover from '../assets/images/projects/crystal-ballroom/cover.jpg';
import villaCover from '../assets/images/projects/thatched-pool-villa/cover.jpg';
import villaBar from '../assets/images/projects/thatched-pool-villa/bar.jpg';
import villaStair from '../assets/images/projects/thatched-pool-villa/stair.jpg';
import cliffCover from '../assets/images/projects/cliffside-house/cover.jpg';
import cliffLiving from '../assets/images/projects/cliffside-house/living.jpg';
import residenceCover from '../assets/images/projects/modern-residence/cover.jpg';
import residenceLiving from '../assets/images/projects/modern-residence/living.jpg';
import residenceKitchen from '../assets/images/projects/modern-residence/kitchen.jpg';
import residenceBath from '../assets/images/projects/modern-residence/bath.jpg';
import longhouseCover from '../assets/images/projects/timber-longhouse/cover.jpg';
import longhouseVeranda from '../assets/images/projects/timber-longhouse/veranda.jpg';
import playgroundCover from '../assets/images/projects/the-playground/cover.jpg';
import playgroundCourt from '../assets/images/projects/the-playground/court.jpg';
import playgroundPickleball from '../assets/images/projects/the-playground/pickleball.jpg';
import hillsideCover from '../assets/images/projects/hillside-villa/cover.jpg';
import hillsideBedroom from '../assets/images/projects/hillside-villa/bedroom.jpg';

export type ProjectCategory = 'Residential' | 'Commercial' | 'Hospitality' | 'Interior';
export type ProjectStatus = 'Completed' | 'Design proposal';

export interface ProjectImage {
	src: ImageMetadata;
	alt: string;
}

export interface Project {
	slug: string;
	title: string;
	/** Short building type, shown in the project index. */
	type: string;
	category: ProjectCategory;
	status: ProjectStatus;
	summary: string;
	cover: ProjectImage;
	detail: ProjectImage;
	/** Optional extra photographs, shown at the bottom of the project dialog. */
	gallery?: ProjectImage[];
}

/*
 * Order matters: the first six fill the signature grid in Work.astro
 * (1 and 4 are the large tiles). Every project appears in the index.
 */
export const projects: Project[] = [
	{
		slug: 'pngb-flagship',
		title: 'PNGB Flagship Building',
		type: 'Retail showroom',
		category: 'Commercial',
		status: 'Completed',
		summary:
			'A flagship building for PNGB, Philippines’ No. 1 Gold Buyer. A pleated, gold-toned crown sits above two storeys of full-height glazing, and inside, a double-height jewellery showroom is lit by a sculptural lotus chandelier.',
		cover: { src: pngbCover, alt: 'The PNGB building at dusk, with a pleated gold crown above a glazed showroom' },
		detail: { src: pngbShowroom, alt: 'Jewellery showroom with curved glass display counters and orange velvet chairs' },
		gallery: [{ src: pngbChandelier, alt: 'A gold lotus chandelier hanging in a double-height entrance hall' }],
	},
	{
		slug: 'thatched-pool-villa',
		title: 'Thatched Pool Villa',
		type: 'Resort villa',
		category: 'Hospitality',
		status: 'Completed',
		summary:
			'A tropical villa under a deep thatched roof, with a plunge pool cantilevered over the slope. Timber ceilings, warm lighting and a floating stone stair make the most of the evening.',
		cover: { src: villaCover, alt: 'A thatched-roof villa at dusk with a glowing plunge pool on a stone base' },
		detail: { src: villaBar, alt: 'A bar and kitchen with a timber ceiling and a textured stone counter' },
		gallery: [{ src: villaStair, alt: 'Floating stone steps lit from below, leading up to the veranda' }],
	},
	{
		slug: 'cliffside-house',
		title: 'Cliffside House',
		type: 'Private residence',
		category: 'Residential',
		status: 'Completed',
		summary:
			'A modern house stepped over a rocky slope. White volumes with timber soffits cantilever towards the view, and the living room opens to the sea through full-height glazing.',
		cover: { src: cliffCover, alt: 'A white modern house with timber soffits cantilevered above a rocky slope' },
		detail: { src: cliffLiving, alt: 'A living room with full-height windows looking out over the sea' },
	},
	{
		slug: 'modern-residence',
		title: 'Modern Two-Storey Residence',
		type: 'Family home',
		category: 'Residential',
		status: 'Completed',
		summary:
			'A two-storey family home with a deep timber-lined roof overhang, a glass-railed balcony across the front and slatted black gates. Inside, bright, open rooms are finished in polished stone.',
		cover: { src: residenceCover, alt: 'A white two-storey house with a timber roof overhang and black slatted gates' },
		detail: { src: residenceLiving, alt: 'A bright living room with a white sectional sofa and polished floors' },
		gallery: [
			{ src: residenceKitchen, alt: 'A kitchen with a black stone island, range hood and stainless appliances' },
			{ src: residenceBath, alt: 'A bathroom with a glass shower and a freestanding jacuzzi tub' },
		],
	},
	{
		slug: 'timber-longhouse',
		title: 'Timber Longhouse',
		type: 'Resort accommodation',
		category: 'Hospitality',
		status: 'Completed',
		summary:
			'A row of timber-clad guest rooms under a single long roof, set beside an infinity pool that mirrors the façade. A shaded veranda runs the full length of the building.',
		cover: { src: longhouseCover, alt: 'A timber-clad longhouse reflected in an infinity pool' },
		detail: { src: longhouseVeranda, alt: 'A timber veranda with lounge seating looking into the trees' },
	},
	{
		slug: 'the-playground',
		title: 'The Playground',
		type: 'Sports & fitness centre',
		category: 'Commercial',
		status: 'Design proposal',
		summary:
			'A sports and fitness centre with an indoor basketball court, pickleball courts, a gym and a court-side café, wrapped in a crisp grey and green façade.',
		cover: { src: playgroundCover, alt: 'The Playground sports centre entrance with a timber-lined canopy' },
		detail: { src: playgroundCourt, alt: 'An indoor basketball court with spectator seating' },
		gallery: [{ src: playgroundPickleball, alt: 'Indoor pickleball courts beside a café seating area' }],
	},
	{
		slug: 'crystal-ballroom',
		title: 'Crystal Ballroom',
		type: 'Events hall',
		category: 'Interior',
		status: 'Completed',
		summary:
			'A banquet and events hall under a layered, coved ceiling hung with large crystal chandeliers. Warm carpeting and concealed lighting keep the room elegant at any size of event.',
		cover: { src: ballroomCover, alt: 'A ballroom with crystal chandeliers, round tables and a stage' },
		detail: { src: pngbChandelier, alt: 'A gold lotus chandelier in a double-height hall' },
	},
	{
		slug: 'hillside-villa',
		title: 'Hillside Villa',
		type: 'Private residence',
		category: 'Residential',
		status: 'Completed',
		summary:
			'A white villa on a stone base, set into a forested hillside. Wide terraces and deep roofs give every room shade and a long view over the trees.',
		cover: { src: hillsideCover, alt: 'A white hillside villa on a stone base surrounded by forest' },
		detail: { src: hillsideBedroom, alt: 'A bedroom with a timber platform bed and warm pendant lights' },
	},
];
