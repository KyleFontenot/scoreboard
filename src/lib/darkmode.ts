// Initial dark-mode class is applied by the inline script in app.html
// before first paint. Keep that script in sync with toggleDarkMode below.

export function toggleDarkMode(): void {
	const ls = localStorage.getItem('sv-darkmode') === 'true';
	const prefers = window.matchMedia('(prefers-color-scheme: dark)').matches;

	if (prefers) {
		document.documentElement.classList.toggle('light-mode');
	} else {
		document.documentElement.classList.toggle('dark-mode');
	}
	localStorage.setItem('sv-darkmode', String(!ls));
}
