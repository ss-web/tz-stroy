import { http, HttpResponse } from 'msw';
import { apartments } from '~/mocks/data';
import type { LayoutType } from '~/types/apartment';

function parseRooms(value: string | null): number[] {
	if (!value) return [];
	return value
		.split(',')
		.map((item) => Number(item.trim()))
		.filter((item) => !Number.isNaN(item));
}

function parseNumber(value: string | null, fallback: number): number {
	if (!value) return fallback;
	const parsed = Number(value);
	return Number.isNaN(parsed) ? fallback : parsed;
}

export const handlers = [
	http.get('/api/apartments', ({ request }) => {
		const url = new URL(request.url);
		const params = url.searchParams;

		const rooms = parseRooms(params.get('rooms'));
		const areaMin = parseNumber(params.get('areaMin'), 0);
		const areaMax = parseNumber(params.get('areaMax'), Infinity);
		const floorMin = parseNumber(params.get('floorMin'), 0);
		const floorMax = parseNumber(params.get('floorMax'), Infinity);
		const layoutType = params.get('layoutType') as LayoutType | null;
		const isDelivered = params.get('isDelivered');

		const filtered = apartments.filter((apt) => {
			if (rooms.length > 0 && !rooms.includes(apt.rooms)) return false;
			if (apt.area < areaMin || apt.area > areaMax) return false;
			if (apt.floor < floorMin || apt.floor > floorMax) return false;
			if (layoutType && apt.layoutType !== layoutType) return false;
			if (isDelivered === 'true' && !apt.isDelivered) return false;
			if (isDelivered === 'false' && apt.isDelivered) return false;
			return true;
		});

		return HttpResponse.json(filtered);
	}),
];
