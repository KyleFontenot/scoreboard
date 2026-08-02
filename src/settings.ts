import type { GlobalSettings } from "./app.d.ts";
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

const settings: GlobalSettings = {
	// This localStorageDarkMode is a setting that persists the dark mode to enable a darkmode button. When false/off, then dark mode takes on browser preference. When on, there are is a little bit of Javascript on the beginning of page load that isn't ideal.
	localStorageDarkMode: false,
	SEO: {
		appName: "Sveltekit Starter",
		// SiteName: the human readable name of the whole parent website.
		siteName(tld = ".com") {
			return this.appName.toLowerCase().concat(tld);
		},
		// Canonical: the true URL to your site. When changing the canonical below, change the "postbuild" script command in package.json as well (since there isn't dynamic JSON importing)
		canonical(tld = "com", str: string) {
			return str || this.appName.toLowerCase().replaceAll(" ", "").concat(tld);
		},
		// canonical: `www.amazon.com`,

		// Description: Try to make description between 180 and 220 characters
		description: "",
		// Space-delimited list of keywords in one string.
		keywords: "",

		// image: the default openGraph image that should be placed in '/static'.
		image: "",
		secureImage() {
			return this.image;
		},
		imageAlt: "Typically brand logo",
		nofollow: false,
		noindex: false,
		nositelinkssearchbox: false,
		notranslate: false,
	},
};
export default settings;
