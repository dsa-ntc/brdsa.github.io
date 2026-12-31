const newsletterUrl = "https://brdsa.solidarity.tech/join";

export const config  = {
	title: 'Baton Rouge DSA',
	location: 'https://brdsa.org',
	tagLine: 'Homepage for Baton Rouge DSA (BRDSA)',
	description: 'Website for the Baton Rouge chapter of the Democratic Socialists of America (BRDSA)',
	author: "BRDSA",
	email: "contact@brdsa.org",
	// national DSA membership, via the chapter's landing page
	joinUrl: "https://go.dsausa.org/batonrouge",
	// chapter email list
	newsletterUrl,
	// title is visible, link is link, caption is put in tooltip <a href={link} title={caption}>{title}</a>
	headerLinks: [
		{ title: 'About', link: '/about', caption:'Learn about our organization' },
		{ title: 'Get Involved', link: '/get-involved', caption:'Learn how you can get involved' },
		{ title: 'Donate', link: '/donate', caption:'Information about donating to BRDSA' },
		{ title: 'Statements', link: '/blog', caption:'See our statements and posts' },
	],
	socials:
	{
		Instagram: 'https://www.instagram.com/batonrougedsa',
		Bluesky: 'https://bsky.app/profile/batonrougedsa.bsky.social',
		Facebook: 'https://www.facebook.com/batonrougeDSA',
		Twitter: 'https://twitter.com/BatonRougeDSA',
		Threads: 'https://threads.com/BatonRougeDSA',
		TikTok: 'https://tiktok.com/@DSABatonRouge',
		GitHub: 'https://github.com/dsa-ntc/brdsa.github.io',
		EmailUs: 'mailto:contact@brdsa.org',
		Newsletter: newsletterUrl,
	}
};

export const defaultQrUrls = [
	'https://program.dsausa.org/#what-we-fight-for-heading',
	'https://go.dsausa.org/batonrouge/',
	'https://www.brdsa.org/',
	'https://www.brdsa.org/donate/',
	'https://www.venmo.com/u/BRDSA/'
];
