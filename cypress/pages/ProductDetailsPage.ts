/// <reference types="cypress" />

export class ProductDetailsPage {
  // Селекторы
  private readonly quantityInput = '#quantity'
  private readonly addToCartButton = 'button:contains("Add to cart"), a:contains("Add to cart")'
  private readonly colorInput = 'input[name="color"]'
  private readonly sizeSelect = 'select[name="size"]'

// Выбирает цвет продукта 
  selectColor(): void {
    cy.get('body').then(($body) => {
      if ($body.find(this.colorInput).length > 0) {
        cy.get(this.colorInput).first()
          .check({ force: true })
          .should('be.checked', { message: 'Цвет должен быть выбран' })
      }
    })
  }

// Выбирает размер продукта (если доступен)
  selectSize(size: string = 'M'): void {
    cy.get('body').then(($body) => {
      if ($body.find(this.sizeSelect).length > 0) {
        cy.get(this.sizeSelect)
          .select(size, { force: true })
          .should('have.value', size, { message: `Размер должен быть установлен в "${size}"` })
      }
    })
  }

// Устанавливает количество продукта
  setQuantity(quantity: number = 1): void {
    cy.get(this.quantityInput, { timeout: 10000 })
      .should('be.visible', { message: 'Поле количества должно быть видимым' })
      .clear()
      .type(quantity.toString())
      .should('have.value', quantity.toString(), { message: `Количество должно быть установлено в ${quantity}` })
  }


// Добавляет продукт в корзину
  addToCart(): void {
    cy.contains('Add to cart', { timeout: 10000 })
      .should('be.visible', { message: 'Кнопка "Add to cart" должна быть видимой' })
      .click({ force: true })
  }

// Проверяет, что появилось модальное окно с сообщением об успешном добавлении
  verifyAddToCartSuccess(): void {
    cy.get('.modal-content', { timeout: 10000 })
      .should('be.visible', { message: 'Модальное окно должно быть видимым после добавления в корзину' })
      .within(() => {
        cy.contains('Added!', { timeout: 5000 })
          .should('be.visible', { message: 'Сообщение "Added!" должно отображаться в модальном окне' })
      })
  }

// Переходит в корзину через модальное окно
  proceedToCart(): void {
    cy.contains('View Cart', { timeout: 10000 })
      .should('be.visible', { message: 'Кнопка "View Cart" должна быть видимой в модальном окне' })
      .click({ force: true })
    
    cy.url({ timeout: 10000 })
      .should('include', '/view_cart', { message: 'URL должен содержать /view_cart после перехода в корзину' })
  }
}

