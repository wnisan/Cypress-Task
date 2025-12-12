/// <reference types="cypress" />

// Расширяем интерфейс Cypress для типизации кастомных команд
declare global {
  namespace Cypress {
    interface Chainable {
      waitForPageLoad(): Chainable<void>
    }
  }
}

export {}