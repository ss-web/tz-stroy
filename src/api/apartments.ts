import type { Apartment, ApartmentFilters } from '~/types/apartment';

function buildQuery(filters: ApartmentFilters): string {
	const params = new URLSearchParams();

	if (filters.rooms.length > 0) {
		params.set('rooms', filters.rooms.join(','));
	}
	params.set('areaMin', String(filters.areaMin));
	params.set('areaMax', String(filters.areaMax));
	params.set('floorMin', String(filters.floorMin));
	params.set('floorMax', String(filters.floorMax));

	if (filters.layoutType) {
		params.set('layoutType', filters.layoutType);
	}
	if (filters.isDelivered) {
		params.set('isDelivered', filters.isDelivered);
	}

	return params.toString();
}

export async function fetchApartments(
	filters: ApartmentFilters,
	signal?: AbortSignal
): Promise<Apartment[]> {
	const query = buildQuery(filters);
	const response = await fetch(`/api/apartments?${query}`, { signal });

	if (!response.ok) {
		throw new Error('Не удалось загрузить квартиры');
	}

	return response.json() as Promise<Apartment[]>;
}
