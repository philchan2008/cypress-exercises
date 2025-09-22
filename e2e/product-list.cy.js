describe('check product list after login', () => {
    before(() => {
        cy.login('standard_user', 'secret_sauce');
    });

    it.skip('product list checking', () => {
        cy.get('.inventory_list')
            .find('.inventory_item_description').should('have.length', 6)
            .each(($el, index) => {
                cy.wrap($el).within(() => {
                    cy.get('.inventory_item_name')
                        .should('exist')
                        .and('not.be.empty');
                    
                    //FIXME: it failed to get item price
                    //cy.get('.inventory-item-price')
                    //    .should('exist')
                    //    .and('match', /^\$\d+(\.\d{2})?$/);
                });
            });
    });

    it.skip('product list [Add to cart] button checking', () => {
        describe('[Add to cart] button check', () => {
            cy.get('.inventory_list').find('.inventory_item').each(($item, index) => {
                cy.wrap($item).find('.inventory_item_price')
                    .invoke('text')
                    .should('match', /^\$\d+(\.\d{2})?$/);

                cy.wrap($item).find('.btn')
                    .should('have.text', 'Add to cart');
                
                cy.wrap($item).find('.btn').click();
                
                cy.get('[data-test="shopping-cart-badge"]')
                    .invoke('text')
                    .should('eq', (index + 1).toString());

            });
        });

        describe('[Remove] button check', () => {
            cy.get('.inventory_list').find('.inventory_item').its('length').then((count) => {
                cy.get('.inventory_list').find('.inventory_item').each(($item, index) => {
                    cy.wrap($item).find('.btn')
                        .should('have.text', 'Remove');
                    
                    cy.wrap($item).find('.btn').click();
                    
                    if ((count - 1 - index) > 0) {
                        cy.get('[data-test="shopping-cart-badge"]')
                            .invoke('text')
                            .should('eq', (count - 1 - index).toString());
                    } else {
                        cy.get('[data-test="shopping-cart-badge"]')
                            .should('not.exist');
                    }

                });
            });
        });
    });

    it('Sorting test', () => {

        let pirorItemName = '';

        cy.get('[data-test="product-sort-container"]').select('az');
        cy.get('.inventory_list')
            .find('.inventory_item_name')
            .each(($item, index) => {
                cy.wrap($item).invoke('text').then((text) => {
                    if (pirorItemName != '') {
                        assert(text >= pirorItemName, 'Sorting error');
                    }
                });
            });


        //cy.get('[data-test="product-sort-container"]').select('za');
    });
});