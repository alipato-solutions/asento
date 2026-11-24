import type { ImageMetadata } from 'astro';

import hillsideVilla from '../assets/images/projects/hillside-villa/cover.jpg';
import pngbFlagship from '../assets/images/projects/pngb-flagship/cover.jpg';
import construction from '../assets/images/site/construction.jpg';
import suburbanHome from '../assets/images/site/suburban-home.jpg';

export interface Service {
	title: string;
	summary: string;
	deliverables: string[];
	image: ImageMetadata;
	alt: string;
}

/** The four disciplines from Asento's brand line, in the same order. */
export const services: Service[] = [
	{
		title: 'Architecture',
		summary:
			'Homes, resorts and commercial buildings designed by a registered and licensed architect, shaped around the site, the climate and the people who will use them.',
		deliverables: ['Site study', 'Concept design', 'Permit drawings', 'Construction drawings'],
		image: hillsideVilla,
		alt: 'A white hillside villa with a stone base, surrounded by tropical forest at golden hour',
	},
	{
		title: 'Design-Build',
		summary:
			'One team from the first sketch to the finished building. Design and construction stay under one roof, so decisions are faster and nothing is lost in handover.',
		deliverables: ['Design', 'Costing', 'Construction', 'Turnover'],
		image: pngbFlagship,
		alt: 'A commercial building with a pleated gold-toned crown and full-height glazing, lit at dusk',
	},
	{
		title: 'Project Management',
		summary:
			'We coordinate contractors, schedules and budgets on your behalf, and keep the build true to the drawings from groundwork to final inspection.',
		deliverables: ['Scheduling', 'Budget control', 'Site supervision', 'Quality checks'],
		image: construction,
		alt: 'A two-storey house under construction with materials on site',
	},
	{
		title: 'Property Listing',
		summary:
			'We help owners present and list their property, with an architect’s eye for what makes a space worth buying or renting.',
		deliverables: ['Property assessment', 'Listing', 'Presentation', 'Buyer enquiries'],
		image: suburbanHome,
		alt: 'A modern two-storey home with a dark hip roof in a suburban street at golden hour',
	},
];
