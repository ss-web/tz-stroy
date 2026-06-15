const FILTER_DEBOUNCE_MS = 400;

describe('Каталог квартир', () => {
	beforeEach(() => {
		cy.visit('/');
		cy.get('[data-testid="app"]', { timeout: 10000 }).should('be.visible');
		cy.get('[data-testid="apartment-list-loading"]', { timeout: 10000 }).should('not.exist');
		cy.get('[data-testid="apartment-card"]', { timeout: 10000 }).should('have.length.at.least', 1);
	});

	it('отображает заголовок и список квартир', () => {
		cy.contains('h1', 'Каталог квартир').should('be.visible');
		cy.get('[data-testid="filters"]').should('be.visible');
		cy.get('[data-testid="apartment-count"]').should('contain.text', 'Найдено:');
		cy.get('[data-testid="apartment-card"]').should('have.length', 9);
	});

	it('подгружает следующую порцию через скользящее окно', () => {
		cy.get('[data-testid="apartment-count"]').should('contain.text', '(показано 1–9)');
		cy.get('[data-testid="apartment-list-next"]').click();
		cy.get('[data-testid="apartment-count"]').should('contain.text', '(показано 4–12)');
		cy.get('[data-testid="apartment-card"]').should('have.length', 9);
		cy.get('[data-testid="apartment-list-prev"]').should('be.visible');
	});

	it('фильтрует по количеству комнат с debounce', () => {
		cy.get('[data-testid="filter-room-1"]').check({ force: true });
		cy.wait(FILTER_DEBOUNCE_MS);
		cy.get('[data-testid="apartment-list-loading"]', { timeout: 10000 }).should('not.exist');
		cy.get('[data-testid="apartment-card"]').each(($card) => {
			cy.wrap($card)
				.find('.apartment-card__title')
				.invoke('text')
				.should('match', /Студия|1-комн/);
		});
	});

	it('фильтрует по статусу сдачи', () => {
		cy.get('[data-testid="filter-delivery"]').select('true');
		cy.wait(FILTER_DEBOUNCE_MS);
		cy.get('[data-testid="apartment-list-loading"]', { timeout: 10000 }).should('not.exist');
		cy.get('[data-testid="apartment-card"] .apartment-card__badge--delivered').should(
			'have.length.at.least',
			1
		);
	});

	it('сбрасывает фильтры', () => {
		cy.get('[data-testid="filter-room-2"]').check({ force: true });
		cy.wait(FILTER_DEBOUNCE_MS);
		cy.get('[data-testid="filters-reset"]').click();
		cy.wait(FILTER_DEBOUNCE_MS);
		cy.get('[data-testid="apartment-count"]').should('contain.text', 'Найдено: 24');
	});

	it('открывает и закрывает попап с деталями', () => {
		cy.get('[data-testid="apartment-card"]').first().click();
		cy.get('[data-testid="apartment-popup"]').should('be.visible');
		cy.get('#popup-title').should('be.visible');
		cy.get('[data-testid="popup-thumbnail-1"]').click();
		cy.get('[data-testid="popup-close"]').click();
		cy.get('[data-testid="apartment-popup"]').should('not.exist');
	});

	it('закрывает попап по клику на оверлей', () => {
		cy.get('[data-testid="apartment-card"]').first().click();
		cy.get('[data-testid="apartment-popup"]').should('be.visible');
		cy.get('[data-testid="popup-overlay"]').click({ force: true });
		cy.get('[data-testid="apartment-popup"]').should('not.exist');
	});
});
