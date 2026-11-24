import type { ImageMetadata } from 'astro';

import oceanLiving from '../assets/images/projects/cliffside-house/living.jpg';
import floatingStair from '../assets/images/projects/thatched-pool-villa/stair.jpg';
import aerial from '../assets/images/site/cliffside-aerial.jpg';
import construction from '../assets/images/site/construction.jpg';

export interface ProcessStep {
	title: string;
	phase: string;
	service: string;
	text: string;
	image: ImageMetadata;
	alt: string;
}

export const process: ProcessStep[] = [
	{
		title: 'Listen',
		phase: 'Consultation & site',
		service: 'Architecture',
		text: 'We visit the site, understand how you want to live or work there, and agree on a brief, a budget and a timeline together.',
		image: oceanLiving,
		alt: 'A living room with full-height windows looking out over the sea',
	},
	{
		title: 'Design',
		phase: 'Concept & plans',
		service: 'Architecture',
		text: 'Concepts and 3D visuals refined with you, then developed into complete, permit-ready plans prepared by a licensed architect.',
		image: floatingStair,
		alt: 'Floating stone steps lit from below, leading up to a timber-ceilinged veranda',
	},
	{
		title: 'Build',
		phase: 'Construction',
		service: 'Design-Build',
		text: 'With design-build, the same team that drew your plans builds them, so the details on paper are the details on site.',
		image: construction,
		alt: 'A two-storey house under construction',
	},
	{
		title: 'Deliver',
		phase: 'Management & turnover',
		service: 'Project Management',
		text: 'Schedules, budgets and contractors are coordinated through to final inspection, ending with a clean turnover of your finished space.',
		image: aerial,
		alt: 'Aerial view of finished villas on a forested cliff above the sea',
	},
];

/** Values shown in the dark band under the process — from Asento's own description. */
export const commitments = [
	{
		icon: 'shield',
		title: 'Licensed and accountable',
		text: 'Every design is led by a registered and licensed architect, who stays responsible for it through construction.',
	},
	{
		icon: 'compass',
		title: 'Precision',
		text: 'Clear drawings, careful detailing and regular checks on site, so what gets built matches what was designed.',
	},
	{
		icon: 'spark',
		title: 'Creativity',
		text: 'From tropical resorts to jewellery showrooms, every project gets a design made for its place and purpose.',
	},
	{
		icon: 'person',
		title: 'Commitment',
		text: 'One firm from idea to turnover. You always know who is responsible and what happens next.',
	},
] as const;
