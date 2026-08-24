import { defineConfig } from 'vite'
import { resolve } from 'path'

// Vite multi-page app config — each HTML page is an independent entry point.
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        menu: resolve(__dirname, 'menu.html'),
        about: resolve(__dirname, 'about.html'),
        reservation: resolve(__dirname, 'reservation.html'),
        contact: resolve(__dirname, 'contact.html'),
        cart: resolve(__dirname, 'cart.html'),
      },
    },
  },
})
