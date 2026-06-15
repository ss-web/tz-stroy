import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '~/App';

async function enableMocking() {
	const { worker } = await import('~/mocks/browser');
	await worker.start({ onUnhandledRequest: 'bypass' });
}

enableMocking().then(() => {
	const root = document.getElementById('root');
	if (!root) throw new Error('Root element not found');

	createRoot(root).render(
		<StrictMode>
			<App />
		</StrictMode>
	);
});
