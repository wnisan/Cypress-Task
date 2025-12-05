/// <reference types="cypress" />

export class CartPage {
  // Селекторы
  private readonly cartTable = 'table#cart_info_table'
  private readonly cartRows = 'tbody tr'
  private readonly productNameCell = 'td.cart_description h4 a'

// Проверяет, что страница корзины загрузилась
  verifyPageLoaded(): void {
    cy.url({ timeout: 10000 })
      .should('include', '/view_cart', { message: 'URL должен содержать /view_cart' })
    
    cy.get(this.cartTable, { timeout: 10000 })
      .should('be.visible', { message: 'Таблица корзины должна быть видимой' })
  }

// Проверяет, что продукт присутствует в корзине
  verifyProductInCart(productName: string): void {
    cy.get(this.cartRows, { timeout: 10000 })
      .should('have.length.at.least', 1, { message: 'В корзине должен быть хотя бы один товар' })
    
    cy.get(this.productNameCell, { timeout: 10000 })
      .should('be.visible', { message: 'Ячейки с названиями продуктов должны быть видимыми' })
      .then(($productNames) => {
        const names = Array.from($productNames).map(el => Cypress.$(el).text().trim())
        const found = names.some(name => name.includes(productName) || productName.includes(name))
        
        expect(found, `Продукт "${productName}" должен быть найден в корзине. Найденные продукты: ${names.join(', ')}`)
          .to.be.true
      })
  }

// Получает информацию о продуктах в корзине
  getCartProducts(): Cypress.Chainable<Array<{ name: string; price: string }>> {
    return cy.get(this.cartRows).then(($rows) => {
      const products: Array<{ name: string; price: string }> = []
      
      $rows.each((index, row) => {
        const $row = Cypress.$(row)
        const name = $row.find(this.productNameCell).text().trim()
        const price = $row.find('td.cart_price p').text().trim()
        
        if (name) {
          products.push({ name, price })
        }
      })
      
      return products
    })
  }
}

