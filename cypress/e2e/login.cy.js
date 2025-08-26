describe('Lazr Login Tests', () => {
  const validEmail = 'dev+test@lazr.io';
  const validPassword = '10203040';
  const invalidEmail = 'wrong@lazr.io';
  const invalidPassword = 'wrongpass';

  beforeEach(() => {
    cy.visit('https://test3.dev.lazr.io/signin');

    // Close cookie banner if it exists
    cy.get('body').then(($body) => {
      if ($body.find('button:contains("Decline")').length) {
        cy.contains('Decline').click();
      }
    });

    // Wait for the form to be fully visible
    cy.get('form', { timeout: 15000 }).should('be.visible');
  });

  it('Valid Login', () => {
    cy.get('form').within(() => {
      cy.get('input[type="email"]')
        .should('be.visible')
        .clear()
        .type(validEmail, { delay: 50 });

      cy.get('input[type="password"]')
        .should('be.visible')
        .clear()
        .type(validPassword, { delay: 50 });

      cy.get('button[type="submit"]').click();
    });

    // Add a simple assertion to confirm login succeeded
    cy.url().should('not.include', '/signin');
  });

  it('Invalid Login', () => {
    cy.get('form').within(() => {
      cy.get('input[type="email"]')
        .should('be.visible')
        .clear()
        .type(invalidEmail, { delay: 50 });

      cy.get('input[type="password"]')
        .should('be.visible')
        .clear()
        .type(invalidPassword, { delay: 50 });

      cy.get('button[type="submit"]').click();
    });

    // Expect an error message
    cy.get('div[role="alert"]').should('exist');
  });
});
