/// <reference types="cypress" />

export class ProductsPage {
  // Селекторы
  private readonly brandFilter = '.brands-name'
  private readonly productWrapper = '.product-image-wrapper'
  private readonly productLink = 'a[href*="/product_details/"]'

  // Фильтрует продукты по бренду
  filterByBrand(brandName: string): void {
    cy.get('body', { timeout: 10000 }).then(($body) => {
      // Проверяем наличие секции брендов
      if ($body.find('.brands-name, .brands_products').length > 0) {
        cy.contains('a', new RegExp(brandName, 'i'), { timeout: 10000 })
          .should('be.visible', { message: `Бренд "${brandName}" должен быть найден на странице` })
          .click({ force: true })
      } else {
        // Альтернативный способ 
        cy.contains('a', new RegExp(brandName, 'i'), { timeout: 10000 })
          .should('be.visible', { message: `Бренд "${brandName}" должен быть найден на странице` })
          .click({ force: true })
      }
    })

    // Ждем обновления списка продуктов после фильтрации
    cy.wait(2000)
    cy.get(this.productWrapper, { timeout: 10000 })
      .should('have.length.at.least', 1, { message: 'После фильтрации должен остаться хотя бы один продукт' })
  }

  // Находит самый дешевый продукт и кликает на него
  findAndClickCheapestProduct(): void {
    cy.get(this.productWrapper, { timeout: 15000 })
      .should('have.length.at.least', 1, { message: 'Должен быть найден хотя бы один продукт' })
      .then(($products) => {
        let cheapestPrice = 999999
        let cheapestProductName = ''
        let cheapestIndex = 0

        $products.each((index, product) => {
          const $product = Cypress.$(product)
          const name = $product.find('p').text().trim()
          const priceText = $product.find('h2').text().trim()
          const priceMatch = priceText.match(/Rs\.\s*(\d+)/i) || priceText.match(/(\d+)/)

          if (priceMatch && name) {
            const price = parseInt(priceMatch[1] || priceMatch[0])

            if (price < cheapestPrice) {
              cheapestPrice = price
              cheapestProductName = name
              cheapestIndex = index
            }
          }
        })

        if (!cheapestProductName) {
          throw new Error('Не удалось найти продукт с ценой')
        }

        // Сохраняем информацию о продукте в алиас
        cy.wrap({ name: cheapestProductName, price: cheapestPrice }).as('selectedProduct')

        // Кликаем на самый дешевый продукт
        cy.get(this.productWrapper).eq(cheapestIndex)
          .find(this.productLink)
          .click({ force: true })
      })
  }
}

