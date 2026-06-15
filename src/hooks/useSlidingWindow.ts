import { useCallback, useEffect, useState } from 'react';
import { slideWindowBackward, slideWindowForward } from '~/utils/slidingWindow';

interface UseSlidingWindowOptions {
	windowSize?: number;
	step?: number;
}

export function useSlidingWindow<T>(
	items: T[],
	{ windowSize = 9, step = 3 }: UseSlidingWindowOptions = {}
) {
	const [startIndex, setStartIndex] = useState(0);

	useEffect(() => {
		setStartIndex(0);
	}, [items]);

	const endIndex = Math.min(startIndex + windowSize, items.length);
	const visibleItems = items.slice(startIndex, endIndex);

	const slideForward = useCallback(() => {
		setStartIndex((current) => slideWindowForward(current, items.length, windowSize, step));
	}, [items.length, step, windowSize]);

	const slideBackward = useCallback(() => {
		setStartIndex((current) => slideWindowBackward(current, step));
	}, [step]);

	return {
		visibleItems,
		startIndex,
		endIndex,
		totalCount: items.length,
		hasPrevious: startIndex > 0,
		hasNext: endIndex < items.length,
		slideForward,
		slideBackward,
	};
}
