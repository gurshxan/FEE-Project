// Cart page — render cart, change quantities, remove items, show totals.
// Demonstrates: localStorage, JSON, arrays/objects, DOM manipulation, functions.
import {
  loadCart, changeQty, removeFromCart, findMenuItem, formatPrice,
} from './script.js'

const TAX_RATE = 0.05 // 5% tax
const view = document.getElementById('cartView')

// Recalculate and re-render the whole cart view.
const renderCart = () => {
  const cart = loadCart()
  view.innerHTML = ''

  // Empty cart state.
  if (cart.length === 0) {
    view.innerHTML = `
      <div class="cart-empty">
        <div class="icon" aria-hidden="true">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet. Let's fix that!</p>
        <a href="menu.html" class="btn btn-primary">Browse the Menu</a>
      </div>
    `
    return
  }

  // Build the layout.
  const layout = document.createElement('div')
  layout.className = 'cart-layout'

  // Left: item list
  const list = document.createElement('div')
  list.className = 'cart-items'

  let subtotal = 0

  cart.forEach((entry) => {
    const item = findMenuItem(entry.id)
    if (!item) return
    const lineTotal = item.price * entry.qty
    subtotal += lineTotal

    const row = document.createElement('div')
    row.className = 'cart-row'
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <h3>${item.name}</h3>
        <span class="price">${formatPrice(item.price)}</span>
        <div class="qty-control">
          <button class="qty-btn" data-dec="${item.id}" aria-label="Decrease quantity">−</button>
          <span class="qty-value">${entry.qty}</span>
          <button class="qty-btn" data-inc="${item.id}" aria-label="Increase quantity">+</button>
        </div>
        <button class="remove-btn" data-remove="${item.id}">Remove</button>
      </div>
      <div class="cart-actions-col">
        <span class="line-total">${formatPrice(lineTotal)}</span>
      </div>
    `
    list.appendChild(row)
  })

  // Right: summary
  const tax = Math.round(subtotal * TAX_RATE)
  const total = subtotal + tax

  const summary = document.createElement('aside')
  summary.className = 'cart-summary'
  summary.innerHTML = `
    <h3>Order Summary</h3>
    <div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
    <div class="summary-row"><span>Taxes (5%)</span><span>${formatPrice(tax)}</span></div>
    <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
    <button class="btn btn-primary btn-block" id="checkoutBtn">Proceed to Checkout</button>
    <a href="menu.html" class="btn btn-ghost btn-block" style="margin-top:0.5rem">Continue Shopping</a>
  `

  layout.appendChild(list)
  layout.appendChild(summary)
  view.appendChild(layout)

  // Wire quantity + remove buttons (event delegation on the list).
  list.addEventListener('click', (e) => {
    const dec = e.target.closest('[data-dec]')
    const inc = e.target.closest('[data-inc]')
    const rem = e.target.closest('[data-remove]')
    if (dec) { changeQty(Number(dec.dataset.dec), -1); renderCart() }
    if (inc) { changeQty(Number(inc.dataset.inc),  1); renderCart() }
    if (rem) { removeFromCart(Number(rem.dataset.remove)); renderCart() }
  })

  // Checkout button (demo — no payment backend in this project).
  const checkout = document.getElementById('checkoutBtn')
  checkout.addEventListener('click', () => {
    checkout.textContent = 'Order placed! ✓'
    checkout.disabled = true
    setTimeout(() => {
      localStorage.removeItem('brewbean_cart')
      renderCart()
      // updateCartBadge from script.js runs via saveCart, so do it manually here:
      const badge = document.getElementById('cartBadge')
      if (badge) badge.textContent = '0'
    }, 1600)
  })
}

// Render once on load, and again whenever the page regains focus
// (so opening two tabs stays roughly in sync).
renderCart()
window.addEventListener('storage', renderCart)
