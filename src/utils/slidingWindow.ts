export interface SlidingWindowRange {
	start: number;
	end: number;
}

export interface SlidingWindowResult<T> extends SlidingWindowRange {
	items: T[];
	hasPrevious: boolean;
	hasNext: boolean;
}

export function getSlidingWindowRange(
	totalLength: number,
	centerIndex: number,
	windowSize: number,
	overscan = 0
): SlidingWindowRange {
	if (totalLength === 0) {
		return { start: 0, end: 0 };
	}

	const size = Math.min(windowSize + overscan * 2, totalLength);
	const half = Math.floor(size / 2);

	let start = Math.max(0, centerIndex - half);
	let end = start + size;

	if (end > totalLength) {
		end = totalLength;
		start = Math.max(0, end - size);
	}

	return { start, end };
}

export function getSlidingWindow<T>(
	items: T[],
	centerIndex: number,
	windowSize: number,
	overscan = 0
): SlidingWindowResult<T> {
	const { start, end } = getSlidingWindowRange(items.length, centerIndex, windowSize, overscan);

	return {
		start,
		end,
		items: items.slice(start, end),
		hasPrevious: start > 0,
		hasNext: end < items.length,
	};
}

export function slideWindowForward(
	currentStart: number,
	totalLength: number,
	windowSize: number,
	step: number
): number {
	if (totalLength <= windowSize) return 0;
	return Math.min(currentStart + step, totalLength - windowSize);
}

export function slideWindowBackward(currentStart: number, step: number): number {
	return Math.max(0, currentStart - step);
}
