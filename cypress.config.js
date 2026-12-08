import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    supportFile: false,
    defaultCommandTimeout: 15000,
    requestTimeout: 15000,
    setupNodeEvents() {},
  },
});
