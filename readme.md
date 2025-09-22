#  Cypress Inventory Tests

End-to-end tests for validating inventory UI and cart functionality using [Cypress](https://www.cypress.io/).

##  Features

- Login flow (single-session or cached)
- Inventory item count, name, price, and button checks
- Add-to-cart interactions
- Lexicographic name comparisons
- Reusable helpers and semantic selectors

##  Setup

```bash
git clone https://github.com/your-username/cypress-inventory-tests.git
cd cypress-inventory-tests
npm install
```

##  Run Tests

```bash
npx cypress open     # interactive mode
npx cypress run      # headless mode
```

##  Structure

```
cypress/
 e2e/
    inventory.cy.js
 support/
    commands.js
    e2e.js
```


##  Custom Commands
- cy.login(username, password)
- cy.compareNames(prev, current)
- cy.validateInventoryItem(item)


##  License
MIT © PhilC2008






