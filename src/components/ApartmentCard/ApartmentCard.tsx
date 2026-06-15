import type { Apartment } from '~/types/apartment';
import { LAYOUT_LABELS } from '~/types/apartment';
import './ApartmentCard.css';

interface ApartmentCardProps {
	apartment: Apartment;
	onClick: (apartment: Apartment) => void;
}

export function ApartmentCard({ apartment, onClick }: ApartmentCardProps) {
	const roomsLabel = apartment.layoutType === 'studio' ? 'Студия' : `${apartment.rooms}-комн.`;

	return (
		<article
			className="apartment-card"
			data-testid="apartment-card"
			data-apartment-id={apartment.id}
			onClick={() => onClick(apartment)}
			onKeyDown={(e) => {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault();
					onClick(apartment);
				}
			}}
			role="button"
			tabIndex={0}
		>
			<div className="apartment-card__image-wrap">
				<img
					className="apartment-card__image"
					src={apartment.image}
					alt={`Квартира ${roomsLabel}`}
					loading="lazy"
				/>
				<span
					className={`apartment-card__badge ${
						apartment.isDelivered
							? 'apartment-card__badge--delivered'
							: 'apartment-card__badge--pending'
					}`}
				>
					{apartment.isDelivered ? 'Сдан' : 'Не сдан'}
				</span>
			</div>

			<div className="apartment-card__body">
				<h3 className="apartment-card__title">{roomsLabel}</h3>
				<p className="apartment-card__layout">{LAYOUT_LABELS[apartment.layoutType]}</p>

				<ul className="apartment-card__details">
					<li className="apartment-card__detail">
						<span className="apartment-card__detail-label">Площадь</span>
						<span className="apartment-card__detail-value">{apartment.area} м²</span>
					</li>
					<li className="apartment-card__detail">
						<span className="apartment-card__detail-label">Этаж</span>
						<span className="apartment-card__detail-value">
							{apartment.floor} / {apartment.totalFloors}
						</span>
					</li>
					<li className="apartment-card__detail">
						<span className="apartment-card__detail-label">Дом</span>
						<span className="apartment-card__detail-value">{apartment.building}</span>
					</li>
				</ul>
			</div>
		</article>
	);
}
