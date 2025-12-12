/// <reference types="cypress" />

import { HomePage } from '../pages/HomePage'
import { ProductsPage } from '../pages/ProductsPage'
import { ProductDetailsPage } from '../pages/ProductDetailsPage'
import { CartPage } from '../pages/CartPage'

describe('Добавление самого дешевого продукта в корзину', () => {
  
  let homePage: HomePage
  let productsPage: ProductsPage
  let productDetailsPage: ProductDetailsPage
  let cartPage: CartPage

  before(() => {
    homePage = new HomePage()
    productsPage = new ProductsPage()
    productDetailsPage = new ProductDetailsPage()
    cartPage = new CartPage()

    homePage.visit()
  })

  it('должен добавить самый дешевый продукт бренда Polo в корзину и проверить его наличие', () => {
    
    cy.log('Переход на страницу продуктов')
    homePage.clickProducts()
    
    cy.log('Фильтрация продуктов по бренду Polo')
    productsPage.filterByBrand('Polo')
    
    cy.log('Поиск самого дешевого продукта')
    productsPage.findAndClickCheapestProduct()
    
    // Сохраняем информацию о продукте 
    cy.get('@selectedProduct').then((product: any) => {
      cy.log(`Выбран продукт: ${product.name}, цена: ${product.price}`)
    })
    
    cy.log('Выбор цвета и размера продукта')
    productDetailsPage.selectColor()
    productDetailsPage.selectSize('M')
    
    cy.log('Установка количества продукта')
    productDetailsPage.setQuantity(1)
    
    cy.log('Добавление продукта в корзину')
    productDetailsPage.addToCart()
    
    cy.log('Проверка модального окна об успешном добавлении')
    productDetailsPage.verifyAddToCartSuccess()
    
    cy.log('Переход в корзину')
    productDetailsPage.proceedToCart()
    
    cy.log('Проверка наличия продукта в корзине')
    cartPage.verifyPageLoaded()
    
    // Получаем информацию о продукте из алиаса и проверяем его наличие в корзине
    cy.get('@selectedProduct').then((product: any) => {
      const productName = product.name
      
      // Проверяем, что имя продукта было сохранено
      expect(productName, 'Название продукта должно быть определено').to.not.be.undefined
      expect(productName, 'Название продукта не должно быть пустым').to.not.be.empty
      
      cartPage.verifyProductInCart(productName)
      cy.log(`Продукт "${productName}" успешно найден в корзине`)
    })
    
    cy.log('Тест успешно завершен с записью видео')
  })
})
