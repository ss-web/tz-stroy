import { useCallback, useState } from 'react';
import type { Apartment, ApartmentFilters } from '~/types/apartment';
import { DEFAULT_FILTERS } from '~/types/apartment';
import { Filters } from '~/components/Filters/Filters';
import { ApartmentList } from '~/components/ApartmentList/ApartmentList';
import { ApartmentPopup } from '~/components/ApartmentPopup/ApartmentPopup';
import { useApartments } from '~/hooks/useApartments';
import { useDebouncedValue } from '~/hooks/useDebouncedValue';
import '~/styles/global.css';
import '~/styles/app.css';

const FILTER_DEBOUNCE_MS = 350;

export function App() {
	const [filters, setFilters] = useState<ApartmentFilters>(DEFAULT_FILTERS);
	const debouncedFilters = useDebouncedValue(filters, FILTER_DEBOUNCE_MS);
	const [selectedApartment, setSelectedApartment] = useState<Apartment | null>(null);
	const { apartments, loading, error } = useApartments(debouncedFilters);
	const isFiltering = filters !== debouncedFilters;

	const handleClosePopup = useCallback(() => {
		setSelectedApartment(null);
	}, []);

	return (
		<div className="app" data-testid="app">
			<header className="app__header">
				<div className="app__header-inner">
					<h1 className="app__title">Каталог квартир</h1>
					<p className="app__subtitle">Выберите параметры и найдите подходящую квартиру</p>
				</div>
			</header>

			<main className="app__main">
				<div className="app__layout">
					<Filters filters={filters} onChange={setFilters} />
					<ApartmentList
						apartments={apartments}
						loading={loading || isFiltering}
						error={error}
						onCardClick={setSelectedApartment}
					/>
				</div>
			</main>

			<ApartmentPopup apartment={selectedApartment} onClose={handleClosePopup} />
		</div>
	);
}
