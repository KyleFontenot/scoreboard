import type { MetaTagsProps } from "svelte-meta-tags";

export interface SessionData {
	user: string | null;
	auth_token: string | null;
}

declare global {
	export type BlogPost = {
		content: string;
		date: string | Date;
		description: string;
		draft: boolean;
		next: number | BlogPost;
		previous: number | BlogPost;
		slug: string;
		tags: string[];
		title: string;
	};

	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface Platform {}

		interface Locals {
			session: import("svelte-kit-cookie-session").Session<SessionData>;
			meta: MetaTagsProps;
		}
		interface Platform {
			env: {
				EMAIL: { send(message: unknown): Promise<void> };
				CONTACT_TO_EMAILS: string;
				DB: D1Database;
			};
			context: {
				waitUntil(promise: Promise<any>): void;
			};
			caches: CacheStorage & { default: Cache };
		}

		interface PageData {
			session: SessionData;
		}

		interface Platform {}

		interface PrivateEnv {}

		interface PublicEnv {}
	}
}
