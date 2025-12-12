import { defineConfig } from 'cypress'

export default defineConfig({
  video: true,                    
  videosFolder: 'cypress/videos', 
  videoCompression: false,        // Не сжимаем видео
  
  e2e: {
    baseUrl: 'https://automationexercise.com/', 
    specPattern: 'cypress/e2e/**/*.cy.ts',
    experimentalRunAllSpecs: true,
    pageLoadTimeout: 60000,       // таймаут загрузки страницы
    defaultCommandTimeout: 20000, // таймаут команд
    setupNodeEvents(on, config) {
    }
  }
})