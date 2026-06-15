import type { Apartment, LayoutType } from '~/types/apartment';

const buildings = ['Корпус А', 'Корпус B', 'Корпус C', 'Корпус D'];
const layoutTypes: LayoutType[] = ['studio', 'euro', 'standard'];

function imageUrl(seed: string, width = 640, height = 480): string {
	return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}

function createApartment(index: number): Apartment {
	const id = String(index + 1);
	const rooms = index % 4 === 0 ? 1 : (index % 4) + 1;
	const layoutType = layoutTypes[index % layoutTypes.length];
	const totalFloors = 12 + (index % 14);
	const floor = 1 + (index % totalFloors);
	const isDelivered = index % 3 !== 0;
	const area = 28 + (index % 15) * 6 + (rooms - 1) * 8;
	const building = buildings[index % buildings.length];

	return {
		id,
		rooms: layoutType === 'studio' ? 1 : rooms,
		layoutType,
		floor,
		totalFloors,
		isDelivered,
		area,
		building,
		image: imageUrl(`apt-${id}-main`),
		gallery: [
			imageUrl(`apt-${id}-g1`, 800, 600),
			imageUrl(`apt-${id}-g2`, 800, 600),
			imageUrl(`apt-${id}-g3`, 800, 600),
		],
	};
}

export const apartments: Apartment[] = Array.from({ length: 24 }, (_, i) => createApartment(i));
