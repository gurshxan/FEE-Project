// Menu page — dynamic rendering, search, and category filtering.
// Demonstrates: DOM manipulation, event listeners, array filter, callback functions.
import { menuItems, createProductCard } from './script.js'

// Unique list of categories plus an "All" option.
const CATEGORIES = ['All', ...new Set(menuItems.map((m) => m.category))]

// Current filter state (let because it changes).
let activeCategory = 'All'
let searchQuery = ''

const grid      = document.getElementById('menuGrid')
const noItems   = document.getElementById('noItems')
const meta      = document.getElementById('menuMeta')
const searchEl  = document.getElementById('menuSearch')
const filterRow = document.getElementById('filterRow')

// Build the category filter buttons once.
const renderFilters = () => {
  filterRow.innerHTML = ''
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'filter-btn' + (cat === activeCategory ? ' active' : '')
    btn.textContent = cat
    btn.dataset.cat = cat
    btn.addEventListener('click', () => {
      activeCategory = cat
      // Update active state on every button.
      filterRow.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.cat === cat)
      })
      renderMenu()
    })
    filterRow.appendChild(btn)
  })
}

// Decide which items match the current search + category.
const getFilteredItems = () => {
  const query = searchQuery.trim().toLowerCase()
  return menuItems.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory
    const matchesSearch = !query ||
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query)
    return matchesCategory && matchesSearch
  })
}

// Render the matching items (or the empty state).
const renderMenu = () => {
  const items = getFilteredItems()
  grid.innerHTML = ''

  if (items.length === 0) {
    noItems.style.display = 'block'
    meta.textContent = '0 items'
    return
  }
  noItems.style.display = 'none'
  meta.textContent = `${items.length} item${items.length > 1 ? 's' : ''} found`
  items.forEach((item) => grid.appendChild(createProductCard(item)))
}

// Event listener on the search box — filters as you type.
searchEl.addEventListener('input', (e) => {
  searchQuery = e.target.value
  renderMenu()
})

// Initialise on load.
renderFilters()
renderMenu()
