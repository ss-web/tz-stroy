export type LayoutType = 'studio' | 'euro' | 'standard';

export interface Apartment {
	id: string;
	rooms: number;
	layoutType: LayoutType;
	floor: number;
	totalFloors: number;
	isDelivered: boolean;
	area: number;
	building: string;
	image: string;
	gallery: string[];
}

export interface ApartmentFilters {
	rooms: number[];
	areaMin: number;
	areaMax: number;
	floorMin: number;
	floorMax: number;
	layoutType: LayoutType | '';
	isDelivered: '' | 'true' | 'false';
}

export const LAYOUT_LABELS: Record<LayoutType, string> = {
	studio: 'Студия',
	euro: 'Евро',
	standard: 'Стандартная',
};

export const DEFAULT_FILTERS: ApartmentFilters = {
	rooms: [],
	areaMin: 20,
	areaMax: 150,
	floorMin: 1,
	floorMax: 25,
	layoutType: '',
	isDelivered: '',
};

export const AREA_RANGE = { min: 20, max: 150 } as const;
export const FLOOR_RANGE = { min: 1, max: 25 } as const;
