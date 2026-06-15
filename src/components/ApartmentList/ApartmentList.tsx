import type { Apartment } from '~/types/apartment';
import { ApartmentCard } from '~/components/ApartmentCard/ApartmentCard';
import { useSlidingWindow } from '~/hooks/useSlidingWindow';
import './ApartmentList.css';

interface ApartmentListProps {
	apartments: Apartment[];
	loading: boolean;
	error: string | null;
	onCardClick: (apartment: Apartment) => void;
}

const WINDOW_SIZE = 9;
const WINDOW_STEP = 3;

export function ApartmentList({ apartments, loading, error, onCardClick }: ApartmentListProps) {
	const {
		visibleItems,
		startIndex,
		endIndex,
		totalCount,
		hasPrevious,
		hasNext,
		slideBackward,
		slideForward,
	} = useSlidingWindow(apartments, { windowSize: WINDOW_SIZE, step: WINDOW_STEP });

	if (loading) {
		return (
			<div className="apartment-list apartment-list--state" data-testid="apartment-list-loading">
				<div className="apartment-list__loader" aria-label="Загрузка" />
				<p className="apartment-list__state-text">Загрузка квартир…</p>
			</div>
		);
	}

	if (error) {
		return (
			<div className="apartment-list apartment-list--state" data-testid="apartment-list-error">
				<p className="apartment-list__state-text apartment-list__state-text--error">{error}</p>
			</div>
		);
	}

	if (apartments.length === 0) {
		return (
			<div className="apartment-list apartment-list--state" data-testid="apartment-list-empty">
				<p className="apartment-list__state-text">
					По вашим фильтрам ничего не найдено. Попробуйте изменить параметры.
				</p>
			</div>
		);
	}

	return (
		<div className="apartment-list" data-testid="apartment-list">
			<p className="apartment-list__count" data-testid="apartment-count">
				Найдено: {totalCount}{' '}
				{totalCount === 1 ? 'квартира' : totalCount < 5 ? 'квартиры' : 'квартир'}
				{totalCount > WINDOW_SIZE && (
					<span className="apartment-list__window-info">
						{' '}
						(показано {startIndex + 1}–{endIndex})
					</span>
				)}
			</p>

			{hasPrevious && (
				<button
					type="button"
					className="apartment-list__nav apartment-list__nav--prev"
					data-testid="apartment-list-prev"
					onClick={slideBackward}
				>
					Показать предыдущие
				</button>
			)}

			<div className="apartment-list__grid">
				{visibleItems.map((apt) => (
					<ApartmentCard key={apt.id} apartment={apt} onClick={onCardClick} />
				))}
			</div>

			{hasNext && (
				<button
					type="button"
					className="apartment-list__nav apartment-list__nav--next"
					data-testid="apartment-list-next"
					onClick={slideForward}
				>
					Показать ещё
				</button>
			)}
		</div>
	);
}
