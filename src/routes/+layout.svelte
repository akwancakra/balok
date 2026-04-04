<script lang="ts">
	import '../app.css';
	import { Toaster } from '$lib/components/ui/sonner';
	import {
		BRAND_ICON_PATH,
		FAVICON_BASE,
		SITE_DESCRIPTION,
		SITE_NAME,
		SITE_TITLE,
		siteUrl
	} from '$lib/site';

	let { children } = $props();

	const ogImage = siteUrl(`${FAVICON_BASE}/android-chrome-512x512.png`);
	const fav = (name: string) => `${FAVICON_BASE}/${name}`;
</script>

<svelte:head>
	<title>{SITE_TITLE}</title>
	<meta name="description" content={SITE_DESCRIPTION} />

	<link rel="canonical" href={siteUrl('/')} />

	<link rel="icon" type="image/png" sizes="32x32" href={fav('favicon-32x32.png')} />
	<link rel="icon" type="image/png" sizes="16x16" href={fav('favicon-16x16.png')} />
	<link rel="shortcut icon" href={fav('favicon.ico')} />
	<link rel="icon" href={BRAND_ICON_PATH} type="image/png" />

	<link rel="apple-touch-icon" sizes="180x180" href={fav('apple-touch-icon-180x180.png')} />
	<link rel="apple-touch-icon" sizes="152x152" href={fav('apple-touch-icon-152x152.png')} />
	<link rel="apple-touch-icon" sizes="120x120" href={fav('apple-touch-icon-120x120.png')} />
	<link rel="apple-touch-icon" sizes="76x76" href={fav('apple-touch-icon-76x76.png')} />
	<link rel="apple-touch-icon" sizes="60x60" href={fav('apple-touch-icon-60x60.png')} />

	<link rel="icon" type="image/png" sizes="192x192" href={fav('android-chrome-192x192.png')} />
	<link rel="icon" type="image/png" sizes="512x512" href={fav('android-chrome-512x512.png')} />

	<link rel="manifest" href={fav('site.webmanifest')} />

	<meta name="msapplication-TileImage" content={fav('mstile-150x150.png')} />
	<meta name="msapplication-TileColor" content="#4a0d12" />
	<meta name="msapplication-config" content={fav('browserconfig.xml')} />

	<meta name="theme-color" content="#4a0d12" />
	<meta name="apple-mobile-web-app-capable" content="yes" />
	<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
	<meta name="apple-mobile-web-app-title" content={SITE_NAME} />
	<meta name="application-name" content={SITE_NAME} />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:title" content={SITE_TITLE} />
	<meta property="og:description" content={SITE_DESCRIPTION} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="512" />
	<meta property="og:image:height" content="512" />

	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={SITE_TITLE} />
	<meta name="twitter:description" content={SITE_DESCRIPTION} />
	<meta name="twitter:image" content={ogImage} />
</svelte:head>

<Toaster richColors={true} />

{@render children?.()}
