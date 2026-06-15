import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';
import type { ApartmentFilters, LayoutType } from '~/types/apartment';
import { AREA_RANGE, DEFAULT_FILTERS, FLOOR_RANGE, LAYOUT_LABELS } from '~/types/apartment';
import './Filters.css';

interface FiltersProps {
	filters: ApartmentFilters;
	onChange: (filters: ApartmentFilters) => void;
}

const ROOM_OPTIONS = [1, 2, 3, 4];

export function Filters({ filters, onChange }: FiltersProps) {
	const toggleRoom = (room: number) => {
		const rooms = filters.rooms.includes(room)
			? filters.rooms.filter((r) => r !== room)
			: [...filters.rooms, room].sort((a, b) => a - b);
		onChange({ ...filters, rooms });
	};

	const resetFilters = () => onChange({ ...DEFAULT_FILTERS });

	return (
		<aside className="filters" data-testid="filters">
			<div className="filters__header">
				<h2 className="filters__title">Фильтры</h2>
				<button
					type="button"
					className="filters__reset"
					data-testid="filters-reset"
					onClick={resetFilters}
				>
					Сбросить
				</button>
			</div>

			<div className="filters__group">
				<span className="filters__label">Количество комнат</span>
				<div className="filters__checkboxes">
					{ROOM_OPTIONS.map((room) => (
						<label key={room} className="filters__checkbox">
							<input
								type="checkbox"
								className="filters__checkbox-input"
								data-testid={`filter-room-${room}`}
								checked={filters.rooms.includes(room)}
								onChange={() => toggleRoom(room)}
							/>
							<span className="filters__checkbox-box" />
							<span className="filters__checkbox-text">{room === 4 ? '4+' : room}</span>
						</label>
					))}
				</div>
			</div>

			<div className="filters__group">
				<span className="filters__label">
					Площадь: {filters.areaMin}–{filters.areaMax} м²
				</span>
				<div className="filters__slider" data-testid="filter-area-slider">
					<Slider
						range
						min={AREA_RANGE.min}
						max={AREA_RANGE.max}
						value={[filters.areaMin, filters.areaMax]}
						onChange={(value) => {
							const [areaMin, areaMax] = value as number[];
							onChange({ ...filters, areaMin, areaMax });
						}}
					/>
				</div>
			</div>

			<div className="filters__group">
				<span className="filters__label">
					Этаж: {filters.floorMin}–{filters.floorMax}
				</span>
				<div className="filters__slider" data-testid="filter-floor-slider">
					<Slider
						range
						min={FLOOR_RANGE.min}
						max={FLOOR_RANGE.max}
						value={[filters.floorMin, filters.floorMax]}
						onChange={(value) => {
							const [floorMin, floorMax] = value as number[];
							onChange({ ...filters, floorMin, floorMax });
						}}
					/>
				</div>
			</div>

			<div className="filters__group">
				<label className="filters__label" htmlFor="layout-type">
					Тип планировки
				</label>
				<select
					id="layout-type"
					className="filters__select"
					data-testid="filter-layout"
					value={filters.layoutType}
					onChange={(e) =>
						onChange({
							...filters,
							layoutType: e.target.value as LayoutType | '',
						})
					}
				>
					<option value="">Все</option>
					{(Object.keys(LAYOUT_LABELS) as LayoutType[]).map((key) => (
						<option key={key} value={key}>
							{LAYOUT_LABELS[key]}
						</option>
					))}
				</select>
			</div>

			<div className="filters__group">
				<label className="filters__label" htmlFor="delivery-status">
					Статус сдачи
				</label>
				<select
					id="delivery-status"
					className="filters__select"
					data-testid="filter-delivery"
					value={filters.isDelivered}
					onChange={(e) =>
						onChange({
							...filters,
							isDelivered: e.target.value as ApartmentFilters['isDelivered'],
						})
					}
				>
					<option value="">Все</option>
					<option value="true">Сдан</option>
					<option value="false">Не сдан</option>
				</select>
			</div>
		</aside>
	);
}
