export const SITE_NAME = 'Balok';
export const SITE_TITLE = 'Balok | Web3 Renewable Energy';
export const SITE_DESCRIPTION =
	'Balok landing page for blockchain-powered renewable energy token and analytics.';

const rawBase =
	typeof import.meta.env.PUBLIC_SITE_URL === 'string'
		? import.meta.env.PUBLIC_SITE_URL.trim().replace(/\/$/, '')
		: '';

/** Absolute URL when PUBLIC_SITE_URL is set; otherwise same-origin path (still valid for many crawlers). */
export function siteUrl(path: string): string {
	const p = path.startsWith('/') ? path : `/${path}`;
	return rawBase ? `${rawBase}${p}` : p;
}

export const FAVICON_BASE = '/images/favicons';
export const BRAND_ICON_PATH = '/images/icon.png';
