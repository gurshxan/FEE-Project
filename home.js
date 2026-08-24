// Home page — renders the "Popular Picks" grid using the shared menu data.
import { menuItems, createProductCard, fetchCoffeeQuote } from './script.js'

// Pick the first 6 items as "popular" (slice returns a new array).
const renderPopular = () => {
  const grid = document.getElementById('popularGrid')
  if (!grid) return
  const popular = menuItems.slice(0, 6)
  popular.forEach((item) => grid.appendChild(createProductCard(item)))
}

// Wire the "Refresh quote" button.
const wireRefresh = () => {
  const btn = document.getElementById('quoteRefresh')
  if (btn) btn.addEventListener('click', fetchCoffeeQuote)
}

document.addEventListener('DOMContentLoaded', () => {
  renderPopular()
  wireRefresh()
})
