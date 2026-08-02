// import type { GlobalSettings } from '../app.js';

import type { OpenGraph, SvelteSeo } from 'svelte-seo/types'; 
// --- To setup ---
/*
  1. Rename the "/env" file to "/.env", and change the random hash to a different random hash
  2. Change color palette and any custom fonts in "/src/styles/_variables.scss"
  3. Add in logos and favicons to /static
      - /static/logo.svg
      - /static/favicon.svg
      - /static/favicon.png
  4. Check custom font loading in /src/app.html. There is a Google Fonts optimizer component for some or any google fonts being used.
  3. Check SvelteKit adapter settings. 
      "Adapter-auto" is the default and works for everything, but just consider special adapters for optimizations
  3. Change the below settings
*/

interface GlobalSettings {
  localStorageDarkMode: boolean;
  design?: DesignSettings;
  SEO: SvelteSeo;
}
interface DesignSettings {
  headerHasShadow: boolean;
}

export const appName = "Sveltekit Starter"
export const description = "Website starter"

// Canonical: the true URL to your site. Like http://amazon.com
export const canonical ='http://starter.com';
export const https = canonical.replace('http', 'https')

const settings: GlobalSettings = {
	// This localStorageDarkMode is a setting that persists the dark mode to enable a darkmode button. When false/off, then dark mode takes on browser preference. When on, there are is a little bit of Javascript on the beginning of page load that isn't ideal for performance. Its a tradeoff of convenicene and features over performance.
	localStorageDarkMode: true,
	design: {
		headerHasShadow: false
	},
	SEO: {
		// Canonical: the true URL to your site. 
		// canonical(tld = 'com', str: string) {
		// 	return str || 'https://' + this.appName.toLowerCase().replaceAll(' ', '').concat(tld);
		// },
    canonical: canonical,

		// Description: Try to make description between 180 and 220 characters
		description: 'starter template',
		// Comma-delimited list of keywords in one string.
		keywords: '',
    openGraph: {
      title: appName,
      type: 'website',
      description: description,
      site_name: appName,
      images: [
        {
          url: `${canonical}/facebook.jpg`,
          secure_url: `${https}/facebook.jpg`,
          alt: appName
        }
      ],
    },
    twitter : {
      title: appName,
      card: "summary",
      site: canonical,
    },
    themeColor: '#f6f6f6',
		nofollow: false,
		noindex: false,
		nositelinkssearchbox: false,
		notranslate: false
	}
};
export default settings;
