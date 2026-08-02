import type { RequestEvent, PageLoad } from "./$types";

export async function load(fo : RequestEvent): PageLoad {
  console.log()
	return {
		meta: {
			title: "Home",
		},
	};
}
