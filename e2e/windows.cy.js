/// <reference types="cypress" />

describe('Windows attributes test', () => {
    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/');
    });

    it('Windows properties check', () => {
        cy.fixture('windows.prop').then((prop) => {
            cy.title().should('eq', prop.title);
            cy.get('head meta[charset]')
                .should('have.attr', 'charset', prop.charset);
            cy.get('.login_logo').invoke('text').should('eq', prop.title);
            //same as below
            cy.get('.login_logo').should('have.text', prop.title);
        });
    });

    it('Windows login form fields check', () => {
        cy.get('[data-test="username"]').should('exist');
        cy.get('.error-message-container').should('exist');
        cy.get('[data-test="login-button"]').should('exist');
    });

    it('Windows check footer notes content', () => {
        cy.get('[data-test="login-credentials"]')
            .should('contain', 'standard_user')
            .should('contain', 'visual_user');
        cy.get('[data-test="login-password"]')
            .should('contain', 'secret_sauce');
    });
});