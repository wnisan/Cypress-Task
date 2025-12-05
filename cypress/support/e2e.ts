import './commands'

// Настройки таймаутов
Cypress.config('defaultCommandTimeout', 15000)
Cypress.config('pageLoadTimeout', 30000)

// Логируем начало теста
beforeEach(() => {
  console.log(`Тест начат: ${Cypress.currentTest.title}`)
})