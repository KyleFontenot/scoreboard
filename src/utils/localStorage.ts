import type { Writable, Readable } from 'svelte/store';

type SvelteStore = Writable<any> | Readable<any>;
interface SaveToLocalStorageOptions {
	store?: SvelteStore;
	append?: boolean;
}

export function saveToLocalStorage(
	storage: string,
	mutation: Object | string,
	options?: SaveToLocalStorageOptions
): void {
	// Instantiate it if it doesnt exist
	if (!localStorage.getItem(storage)) {
		localStorage.setItem(storage, JSON.stringify({}));
	}
	const data = typeof mutation === 'string' ? JSON.parse(mutation) : mutation;

	if (options?.append === true) {
		const current = JSON.parse(localStorage.getItem(storage)!);
		console.log(current);
		if (Array.isArray(current)) {
			current.push(data);

			if (options.store) {
				// console.log(options.store)
				options.store.update((prev: SvelteStore) => {
					prev.push(data);
					return prev;
				});
			}
		} else {
			Object.assign(current, data);
		}
		if (options.store) {
			// console.log(options.store)
			options.store.update((prev: SvelteStore) => {
				prev.push(data);
				return prev;
			});
		}
	} else {
		localStorage.setItem(storage, JSON.stringify(data));
		if (options.store) {
			// console.log(options.store)
			options.store.set(data);
		}
	}
}
