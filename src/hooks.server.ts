import { handleSession } from "svelte-kit-cookie-session";
import { SESSION_SECRET } from "$env/static/private";

export const handle = handleSession(
	{
		init: () => ({
			user: null,
			groups: null,
		}),
		secret: SESSION_SECRET,
	},
	({ event, resolve }) => {
		return resolve(event);
	},
);
