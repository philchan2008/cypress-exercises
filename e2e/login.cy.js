describe('User login', () => {
    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/');
    });

    it('wrong login check', () => {
        cy.fixture('errors').then((err) => {
            it('no login provided', () => {
                cy.get('[data-test="username"]').clear();
                cy.get('[data-test="login-button"]').click();
                cy.get('.error-message-container').should('have.text', error.noLogin);
            });

            it('no password provided', () => {
                cy.get('[data-test="password"]').clear();
                cy.get('[data-test="login-button"]').click();
                cy.get('.error-message-container').should('have.text', error.noPassword)
            });

            it('wrong username provided', () => {
                cy.get('[data-test="username"]').type('wrong_user');
                cy.get('[data-test="password"]').type('secret_sauce');
                cy.get('[data-test="login-button"]').click();
                cy.get('.error-message-container').should('have.text', error.userNotMatched);
            });

            it('wrong password provided', () => {
                cy.get('[data-test="username"]').type('standard_user');
                cy.get('[data-test="password"]').type('wrong password');
                cy.get('[data-test="login-button"]').click();
                cy.get('.error-message-container').should('have.text', error.wrongPassword);
            });
        });
    });

    it('standard_user login', () => {
        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();
        cy.get('[data-test="title"]').invoke('text').should('eq', 'Products');
    });
});