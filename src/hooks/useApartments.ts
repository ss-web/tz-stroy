import { useEffect, useState } from 'react';
import type { ApartmentFilters } from '~/types/apartment';
import { fetchApartments } from '~/api/apartments';
import type { Apartment } from '~/types/apartment';

export function useApartments(filters: ApartmentFilters) {
	const [apartments, setApartments] = useState<Apartment[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const controller = new AbortController();

		async function load() {
			setLoading(true);
			setError(null);

			try {
				const data = await fetchApartments(filters, controller.signal);
				setApartments(data);
			} catch (err) {
				if (controller.signal.aborted) return;
				setError(err instanceof Error ? err.message : 'Ошибка загрузки');
			} finally {
				if (!controller.signal.aborted) {
					setLoading(false);
				}
			}
		}

		void load();

		return () => controller.abort();
	}, [filters]);

	return { apartments, loading, error };
}
