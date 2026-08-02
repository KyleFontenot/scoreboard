import type { MetaTagsProps } from "$components/MetaTags.svelte";
import type { ServerLoadEvent } from "@sveltejs/kit";

export async function load({ locals, request }: ServerLoadEvent) {
  const { url } = request;

  const meta = Object.freeze({
    title: "BASE",
    titleTemplate: "BASE | %s",
    description:
      "Svelte Meta Tags is a Svelte component for managing meta tags and SEO in your Svelte applications.",
    canonical: url,
    openGraph: {
      type: "website",
      url: url,
      locale: "en_IE",
      title: "Open Graph Title",
      description: "Open Graph Description",
      siteName: "SiteName",
      images: [
        //{
        //	url: "",
        //	alt: "Og Image Alt",
        //	width: 800,
        //	height: 600,
        //	secureUrl: "",
        //	type: "image/jpeg",
        //},
      ],
    },
  }) satisfies MetaTagsProps;

  return {
    session: locals.session.data,
    meta,
  };
}
