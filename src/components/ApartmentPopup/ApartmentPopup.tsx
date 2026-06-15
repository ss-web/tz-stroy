import { useEffect, useState } from 'react';
import type { Apartment } from '~/types/apartment';
import { LAYOUT_LABELS } from '~/types/apartment';
import './ApartmentPopup.css';

interface ApartmentPopupProps {
	apartment: Apartment | null;
	onClose: () => void;
}

export function ApartmentPopup({ apartment, onClose }: ApartmentPopupProps) {
	const [visible, setVisible] = useState(false);
	const [activeImage, setActiveImage] = useState(0);

	useEffect(() => {
		if (!apartment) {
			setVisible(false);
			return;
		}

		setActiveImage(0);
		const frame = requestAnimationFrame(() => setVisible(true));

		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose();
		};

		document.body.style.overflow = 'hidden';
		document.addEventListener('keydown', handleKeyDown);

		return () => {
			cancelAnimationFrame(frame);
			document.body.style.overflow = '';
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [apartment, onClose]);

	const handleClose = () => {
		setVisible(false);
		setTimeout(onClose, 250);
	};

	if (!apartment) return null;

	const roomsLabel = apartment.layoutType === 'studio' ? 'Студия' : `${apartment.rooms}-комнатная`;

	const allImages = [apartment.image, ...apartment.gallery];

	return (
		<div
			className={`popup ${visible ? 'popup--visible' : ''}`}
			role="dialog"
			aria-modal="true"
			aria-labelledby="popup-title"
			data-testid="apartment-popup"
		>
			<button
				type="button"
				className="popup__overlay"
				aria-label="Закрыть"
				data-testid="popup-overlay"
				onClick={handleClose}
			/>

			<div className={`popup__content ${visible ? 'popup__content--visible' : ''}`}>
				<button
					type="button"
					className="popup__close"
					aria-label="Закрыть"
					data-testid="popup-close"
					onClick={handleClose}
				>
					✕
				</button>

				<div className="popup__gallery">
					<img className="popup__main-image" src={allImages[activeImage]} alt={roomsLabel} />
					<div className="popup__thumbnails">
						{allImages.map((src, index) => (
							<button
								key={src}
								type="button"
								className={`popup__thumbnail ${
									index === activeImage ? 'popup__thumbnail--active' : ''
								}`}
								data-testid={`popup-thumbnail-${index}`}
								onClick={() => setActiveImage(index)}
							>
								<img src={src} alt="" />
							</button>
						))}
					</div>
				</div>

				<div className="popup__info">
					<h2 id="popup-title" className="popup__title">
						{roomsLabel}
					</h2>
					<p className="popup__subtitle">{LAYOUT_LABELS[apartment.layoutType]}</p>

					<dl className="popup__details">
						<div className="popup__detail">
							<dt className="popup__detail-label">Комнат</dt>
							<dd className="popup__detail-value">{apartment.rooms}</dd>
						</div>
						<div className="popup__detail">
							<dt className="popup__detail-label">Планировка</dt>
							<dd className="popup__detail-value">{LAYOUT_LABELS[apartment.layoutType]}</dd>
						</div>
						<div className="popup__detail">
							<dt className="popup__detail-label">Площадь</dt>
							<dd className="popup__detail-value">{apartment.area} м²</dd>
						</div>
						<div className="popup__detail">
							<dt className="popup__detail-label">Этаж</dt>
							<dd className="popup__detail-value">
								{apartment.floor} из {apartment.totalFloors}
							</dd>
						</div>
						<div className="popup__detail">
							<dt className="popup__detail-label">Дом</dt>
							<dd className="popup__detail-value">{apartment.building}</dd>
						</div>
						<div className="popup__detail">
							<dt className="popup__detail-label">Статус</dt>
							<dd className="popup__detail-value">
								<span
									className={`popup__status ${
										apartment.isDelivered ? 'popup__status--delivered' : 'popup__status--pending'
									}`}
								>
									{apartment.isDelivered ? 'Сдан' : 'Не сдан'}
								</span>
							</dd>
						</div>
					</dl>
				</div>
			</div>
		</div>
	);
}
