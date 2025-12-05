/// <reference types="cypress" />

// Расширяем интерфейс Cypress для типизации кастомных команд
declare global {
  namespace Cypress {
    interface Chainable {
      waitForPageLoad(): Chainable<void>
    }
  }
}

// Ожидает полной загрузки страницы
Cypress.Commands.add('waitForPageLoad', () => {
  cy.window().then((win) => {
    return new Cypress.Promise((resolve) => {
      if (win.document.readyState === 'complete') {
        resolve()
      } else {
        win.addEventListener('load', () => resolve())
      }
    })
  })
})

export {}