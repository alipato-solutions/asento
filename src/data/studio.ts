/* ------------------------------------------------------------------ */
/*  Business details — the single source of truth for Asento's        */
/*  name, contact info and address. Taken from the Asento Facebook     */
/*  page (cover, intro and Details panel).                             */
/* ------------------------------------------------------------------ */

export const studio = {
	name: 'Asento',
	tagline: 'Architecture · Design-Build · Project Management · Property Listing',
	shortTagline: 'Architecture & Design-Build',
	description:
		'ASENTO is a multidisciplinary firm specializing in Architecture, Design-Build, Project Management, and Property Listings. We transform ideas into purposeful spaces and deliver projects with precision, creativity, and commitment.',
	credential: 'Registered & Licensed Architect',
	email: 'arthemcantero@gmail.com',
	/** Displayed form. `phoneHref` is the dialable international form. */
	phone: '0976 358 4137',
	phoneHref: '+639763584137',
	address: {
		street: 'Kingfisher St, Amaia Scapes',
		city: 'General Trias',
		province: 'Cavite',
		postcode: '4107',
		country: 'Philippines',
	},
	hours: 'Open daily',
	/**
	 * Add the Facebook page URL here to show it in the footer, e.g.
	 * { label: 'Facebook', href: 'https://www.facebook.com/<page>' }
	 */
	socials: [] as { label: 'Facebook'; href: string }[],
};

export const addressLine = `${studio.address.street}, ${studio.address.city}, ${studio.address.province} ${studio.address.postcode}`;
export const cityLine = `${studio.address.city}, ${studio.address.province}`;

export const nav = [
	{ label: 'Studio', href: '#studio' },
	{ label: 'Services', href: '#services' },
	{ label: 'Process', href: '#process' },
	{ label: 'Work', href: '#work' },
	{ label: 'Contact', href: '#contact' },
];

export const stats = [
	{
		value: 4,
		suffix: '',
		label: 'Disciplines under one firm: architecture, design-build, project management and property listing.',
	},
	{
		value: 7,
		suffix: ' days',
		label: 'A week we are open. Call, message or email whenever it suits you.',
	},
];
