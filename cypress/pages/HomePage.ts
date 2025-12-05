/// <reference types="cypress" />

export class HomePage {
  // Селекторы
  private readonly productsLink = 'a[href="/products"]'
  private readonly logo = 'img[src="/static/images/home/logo.png"]'

// Открывает главную страницу
  visit(): void {
    cy.visit('https://automationexercise.com/', { timeout: 60000 })
    cy.wait(2000) 
    this.verifyPageLoaded()
  }

// Проверяет, что страница загрузилась
  verifyPageLoaded(): void {
    cy.title({ timeout: 15000 }).should('contain', 'Automation Exercise', { message: 'Заголовок страницы должен содержать "Automation Exercise"' })
    cy.get('body', { timeout: 15000 }).should('be.visible')
    
    // Альтернативная проверка 
    cy.get('body').should('contain', 'AutomationExercise', { message: 'Страница должна содержать текст "AutomationExercise"' })
  }

// Переходит на страницу продуктов
  clickProducts(): void {
    cy.contains(' Products').click({ force: true })
    cy.url({ timeout: 10000 }).should('include', '/products', { message: 'URL должен содержать /products после клика на Products' })
  }
}

