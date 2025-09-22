#  Cypress Tests Practice

End-to-end tests for validating inventory UI and cart functionality using [Cypress](https://www.cypress.io/).

##  Features

- Login flow (single-session or cached)
- Inventory item count, name, price, and button checks
- Add-to-cart interactions
- Lexicographic name comparisons (TBC)
- Reusable helpers and semantic selectors (TBC)

##  Setup

```bash
git clone https://github.com/philchan2008/cypress-demoqa-test.git
cd cypress-demoqa-test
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
    *.cy.js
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






