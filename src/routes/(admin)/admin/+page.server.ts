import type { PageServerLoad } from "./$types";
// import { getKv, setKv, listKv, devKvStore } from "$lib/KVaccess";
import { redirect } from "@sveltejs/kit";
// import { KVnamespaces } from '../../../lib/settings';

export const load = (async ({ platform, locals }) => {
	//const session = await locals.getSession();

	if (!locals.session) {
		throw redirect(308, "/profile");
	}


	return {};
}) satisfies PageServerLoad;

export const actions = {
	//An example
	addItem: async ({ request, platform }) => {
		const data = await request.formData();
		const address = data.get("address");
		const urlslug = data.get("urlslug");
		if (!address || !urlslug) {
			return {
				success: false,
			};
		}
		return {
			success: true,
		};
	},
};
