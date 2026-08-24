// Brew & Bean — shared data + shared logic loaded on every page.
// Demonstrates: const, arrow functions, objects, arrays, localStorage, JSON,
// DOM manipulation, event listeners, and a Promise-based async Fetch API feature.

/* ----------------------------------------------------------------------------
 * MENU DATA — array of objects (syllabus: Arrays + Objects)
 * Each object describes one product sold on the Menu page and Home page.
 * -------------------------------------------------------------------------- */
const menuItems = [
  { id: 1,  name: 'Caramel Macchiato',  category: 'Coffee',     price: 220, rating: 4.8, description: 'Rich espresso blended with creamy milk and caramel.', image: 'https://images.pexels.com/photos/15800983/pexels-photo-15800983.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 2,  name: 'Classic Cappuccino', category: 'Coffee',     price: 180, rating: 4.7, description: 'Espresso topped with steamed milk and thick foam.',      image: 'https://images.pexels.com/photos/28496565/pexels-photo-28496565.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 3,  name: 'Flat White',         category: 'Coffee',     price: 200, rating: 4.6, description: 'Smooth double espresso with silky micro-foam.',        image: 'https://images.pexels.com/photos/36851643/pexels-photo-36851643.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 4,  name: 'Hazelnut Latte',     category: 'Coffee',     price: 240, rating: 4.9, description: 'Espresso with steamed milk and roasted hazelnut syrup.', image: 'https://images.pexels.com/photos/15801056/pexels-photo-15801056.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 5,  name: 'Iced Americano',     category: 'Cold Drinks',price: 160, rating: 4.4, description: 'Chilled espresso shots over water and ice.',           image: 'https://images.pexels.com/photos/4869290/pexels-photo-4869290.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 6,  name: 'Cold Brew Coffee',   category: 'Cold Drinks',price: 210, rating: 4.7, description: 'Slow-steeped 18 hours for a smooth, low-acidity brew.', image: 'https://images.pexels.com/photos/17298820/pexels-photo-17298820.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 7,  name: 'Iced Caramel Latte', category: 'Cold Drinks',price: 230, rating: 4.8, description: 'Cold milk espresso with caramel drizzle over ice.',    image: 'https://images.pexels.com/photos/20854091/pexels-photo-20854091.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 8,  name: 'Masala Chai',        category: 'Tea',        price: 120, rating: 4.6, description: 'Spiced black tea brewed with milk and cardamom.',      image: 'https://images.pexels.com/photos/30742323/pexels-photo-30742323.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 9,  name: 'Green Tea',          category: 'Tea',        price: 110, rating: 4.3, description: 'Light, refreshing sencha green tea leaves.',           image: 'https://images.pexels.com/photos/2480399/pexels-photo-2480399.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 10, name: 'Hot Chocolate',      category: 'Tea',        price: 150, rating: 4.7, description: 'Rich cocoa topped with whipped cream and drizzle.',    image: 'https://images.pexels.com/photos/20854097/pexels-photo-20854097.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 11, name: 'Butter Croissant',   category: 'Pastries',   price: 90,  rating: 4.5, description: 'Flaky, buttery French croissant baked fresh daily.',   image: 'https://images.pexels.com/photos/13439698/pexels-photo-13439698.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 12, name: 'Almond Croissant',   category: 'Pastries',   price: 120, rating: 4.8, description: 'Croissant filled with almond cream and toasted flakes.',image: 'https://images.pexels.com/photos/29125004/pexels-photo-29125004.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 13, name: 'Blueberry Muffin',   category: 'Pastries',   price: 100, rating: 4.4, description: 'Soft muffin packed with fresh blueberries.',           image: 'https://images.pexels.com/photos/8017963/pexels-photo-8017963.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 14, name: 'Chocolate Brownie',  category: 'Desserts',   price: 140, rating: 4.9, description: 'Fudgy chocolate brownie dusted with cocoa.',           image: 'https://images.pexels.com/photos/38028980/pexels-photo-38028980.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 15, name: 'Choco Lava Cake',    category: 'Desserts',   price: 180, rating: 4.9, description: 'Warm cake with a molten chocolate centre.',            image: 'https://images.pexels.com/photos/37418888/pexels-photo-37418888.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 16, name: 'Caramel Cheesecake', category: 'Desserts',   price: 200, rating: 4.8, description: 'Creamy cheesecake topped with salted caramel.',        image: 'https://images.pexels.com/photos/24206900/pexels-photo-24206900.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
]

/* ----------------------------------------------------------------------------
 * TESTIMONIALS — rendered dynamically on the home page
 * -------------------------------------------------------------------------- */
const testimonials = [
  { name: 'Aarav Sharma',  role: 'Regular Customer', rating: 5, text: 'Brew & Bean is my daily ritual. The Caramel Macchiato is the best in the city and the staff feel like family.' },
  { name: 'Priya Nair',    role: 'Coffee Enthusiast',rating: 5, text: 'Beautiful interiors, calm music, and honestly the smoothest flat white I have ever had. My go-to study spot.' },
  { name: 'Rohan Mehta',   role: 'Food Blogger',     rating: 4, text: 'The pastries are baked to perfection and the cold brew is dangerously good. Highly recommend the lava cake!' },
]

/* ----------------------------------------------------------------------------
 * CART STORAGE — uses localStorage so the cart survives a page refresh
 * Demonstrates: JSON.stringify / JSON.parse, browser storage
 * -------------------------------------------------------------------------- */
const CART_KEY = 'brewbean_cart'

// Read cart from localStorage; return an array of { id, qty } objects.
const loadCart = () => {
  try {
    const raw = localStorage.getItem(CART_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (err) {
    // If storage is corrupt or unavailable, start fresh.
    console.error('Could not load cart:', err)
    return []
  }
}

// Write cart to localStorage as a JSON string.
const saveCart = (cart) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart))
  updateCartBadge()
}

// Total number of items (sum of quantities, not distinct products).
const cartCount = () => loadCart().reduce((sum, item) => sum + item.qty, 0)

// Add a product id to the cart (increase qty if already present).
const addToCart = (id) => {
  const cart = loadCart()
  const existing = cart.find((item) => item.id === id)
  if (existing) {
    existing.qty += 1
  } else {
    cart.push({ id, qty: 1 })
  }
  saveCart(cart)
  pulseCartBadge()
}

// Change quantity by a delta (+1 / -1); remove when it drops to zero.
const changeQty = (id, delta) => {
  let cart = loadCart()
  const item = cart.find((i) => i.id === id)
  if (!item) return
  item.qty += delta
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== id)
  }
  saveCart(cart)
}

// Remove a product from the cart entirely.
const removeFromCart = (id) => {
  const cart = loadCart().filter((item) => item.id !== id)
  saveCart(cart)
}

// Look up a full menu object from an id (used on the cart page).
const findMenuItem = (id) => menuItems.find((m) => m.id === id)

/* ----------------------------------------------------------------------------
 * NAVBAR — shared across every page. Built once in JS so the markup
 * stays consistent and the cart badge is always live.
 * -------------------------------------------------------------------------- */
const NAV_LINKS = [
  { href: 'index.html',        label: 'Home' },
  { href: 'menu.html',         label: 'Menu' },
  { href: 'about.html',        label: 'About' },
  { href: 'reservation.html',  label: 'Reservation' },
  { href: 'contact.html',      label: 'Contact' },
]

const buildNavbar = () => {
  const header = document.createElement('header')
  header.className = 'navbar'
  header.innerHTML = `
    <div class="nav-container">
      <a href="index.html" class="brand" aria-label="Brew and Bean home">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z"/>
            <path d="M16 10h2.5a2.5 2.5 0 0 1 0 5H16"/>
            <path d="M7 2c-.5 1 .5 2 0 3M11 2c-.5 1 .5 2 0 3"/>
          </svg>
        </span>
        <span class="brand-text">Brew &amp; Bean</span>
      </a>
      <nav class="nav-links" id="navLinks" aria-label="Primary navigation">
        ${NAV_LINKS.map((l) => `<a href="${l.href}">${l.label}</a>`).join('')}
      </nav>
      <div class="nav-actions">
        <a href="cart.html" class="cart-link" id="cartLink" aria-label="View cart">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/>
            <path d="M2 3h2.2l2 12.5a2 2 0 0 0 2 1.5h8.6a2 2 0 0 0 2-1.6L21 7H5.2"/>
          </svg>
          <span class="cart-badge" id="cartBadge">0</span>
        </a>
        <button class="hamburger" id="hamburger" aria-label="Open menu" aria-expanded="false" aria-controls="navLinks">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  `
  return header
}

const buildFooter = () => {
  const footer = document.createElement('footer')
  footer.className = 'site-footer'
  footer.innerHTML = `
    <div class="footer-grid">
      <div class="footer-col footer-brand">
        <span class="brand-text">Brew &amp; Bean</span>
        <p>Crafted Coffee. Cozy Moments. Brewed with love since 2015.</p>
      </div>
      <div class="footer-col">
        <h4>Explore</h4>
        <a href="index.html">Home</a>
        <a href="menu.html">Menu</a>
        <a href="about.html">About</a>
        <a href="reservation.html">Reservation</a>
        <a href="contact.html">Contact</a>
      </div>
      <div class="footer-col">
        <h4>Visit Us</h4>
        <p>42, Coffee Lane,<br>Bandra West, Mumbai 400050</p>
        <p>+91 98765 43210<br>hello@brewandbean.in</p>
      </div>
      <div class="footer-col">
        <h4>Opening Hours</h4>
        <p>Mon – Fri: 7:00 AM – 10:00 PM<br>Sat – Sun: 8:00 AM – 11:00 PM</p>
        <div class="socials" aria-label="Social media">
          <a href="#" aria-label="Instagram">IG</a>
          <a href="#" aria-label="Facebook">FB</a>
          <a href="#" aria-label="Twitter">TW</a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; ${new Date().getFullYear()} Brew &amp; Bean. Brewed for a college frontend project.</p>
    </div>
  `
  return footer
}

// Keep the cart badge number in sync across every page.
const updateCartBadge = () => {
  const badge = document.getElementById('cartBadge')
  if (badge) badge.textContent = cartCount()
}

// Small bounce animation so the user notices an item was added.
const pulseCartBadge = () => {
  const badge = document.getElementById('cartBadge')
  if (!badge) return
  badge.classList.remove('pulse')
  // Restart the animation (reflow trick).
  void badge.offsetWidth
  badge.classList.add('pulse')
}

/* ----------------------------------------------------------------------------
 * PRODUCT CARD — reused by the home page and the menu page.
 * -------------------------------------------------------------------------- */
const formatPrice = (n) => '₹' + n

const starRow = (rating) => {
  const full = Math.round(rating)
  let html = ''
  for (let i = 0; i < 5; i++) {
    html += i < full ? '<span class="star full">★</span>' : '<span class="star">★</span>'
  }
  return html
}

const createProductCard = (item) => {
  const card = document.createElement('article')
  card.className = 'product-card'
  card.innerHTML = `
    <div class="product-media">
      <img src="${item.image}" alt="${item.name}" loading="lazy" />
      <span class="product-cat">${item.category}</span>
    </div>
    <div class="product-body">
      <h3>${item.name}</h3>
      <p class="product-desc">${item.description}</p>
      <div class="product-foot">
        <div class="product-meta">
          <span class="product-price">${formatPrice(item.price)}</span>
          <span class="product-rating" aria-label="Rated ${item.rating} out of 5">${starRow(item.rating)} ${item.rating}</span>
        </div>
        <button class="btn btn-primary btn-sm" data-add="${item.id}">Add to Cart</button>
      </div>
    </div>
  `
  return card
}

// Delegate clicks for every [data-add] button on the page.
const wireAddToCartButtons = (root = document) => {
  root.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add]')
    if (!btn) return
    const id = Number(btn.dataset.add)
    addToCart(id)
    btn.textContent = 'Added ✓'
    setTimeout(() => { btn.textContent = 'Add to Cart' }, 1200)
  })
}

/* ----------------------------------------------------------------------------
 * HAMBURGER MENU — toggles the mobile nav open/closed
 * -------------------------------------------------------------------------- */
const wireHamburger = () => {
  const btn = document.getElementById('hamburger')
  const links = document.getElementById('navLinks')
  if (!btn || !links) return
  btn.addEventListener('click', () => {
    const open = links.classList.toggle('open')
    btn.classList.toggle('active', open)
    btn.setAttribute('aria-expanded', String(open))
  })
  // Close menu after clicking a link (mobile).
  links.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      links.classList.remove('open')
      btn.classList.remove('active')
      btn.setAttribute('aria-expanded', 'false')
    })
  })
}

/* ----------------------------------------------------------------------------
 * NEWSLETTER FORM — client-side validation + success message, no reload
 * -------------------------------------------------------------------------- */
const wireNewsletter = () => {
  const form = document.getElementById('newsletterForm')
  if (!form) return
  const input = form.querySelector('input[type="email"]')
  const msg = document.getElementById('newsletterMsg')
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const value = input.value.trim()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    if (!valid) {
      msg.textContent = 'Please enter a valid email address.'
      msg.className = 'form-msg error'
      return
    }
    msg.textContent = 'Thank you for subscribing! Check your inbox for a welcome treat.'
    msg.className = 'form-msg success'
    form.reset()
  })
}

/* ----------------------------------------------------------------------------
 * TESTIMONIALS — render review cards from the JS array
 * -------------------------------------------------------------------------- */
const renderTestimonials = () => {
  const wrap = document.getElementById('testimonialGrid')
  if (!wrap) return
  wrap.innerHTML = ''
  testimonials.forEach((t) => {
    const card = document.createElement('article')
    card.className = 'testimonial-card'
    card.innerHTML = `
      <div class="quote-mark" aria-hidden="true">&ldquo;</div>
      <div class="stars" aria-label="Rated ${t.rating} out of 5">${starRow(t.rating)}</div>
      <p class="testimonial-text">${t.text}</p>
      <div class="testimonial-author">
        <div class="avatar">${t.name.charAt(0)}</div>
        <div>
          <strong>${t.name}</strong>
          <span>${t.role}</span>
        </div>
      </div>
    `
    wrap.appendChild(card)
  })
}

/* ----------------------------------------------------------------------------
 * API FEATURE — "Coffee Inspiration" quote of the day.
 * Demonstrates: async/await, Promises, Fetch API, try/catch, loading state,
 * and a graceful fallback when the API is unavailable.
 * -------------------------------------------------------------------------- */
const fetchCoffeeQuote = async () => {
  const box = document.getElementById('quoteBox')
  if (!box) return
  const loadingEl = box.querySelector('.quote-loading')
  const contentEl = box.querySelector('.quote-content')
  if (loadingEl) loadingEl.style.display = 'block'
  if (contentEl) contentEl.style.display = 'none'

  try {
    // Public, CORS-enabled quote API.
    const res = await fetch('https://api.quotable.io/random')
    if (!res.ok) throw new Error('Network response was not ok')
    const data = await res.json()
    if (loadingEl) loadingEl.style.display = 'none'
    if (contentEl) {
      contentEl.style.display = 'block'
      contentEl.innerHTML = `
        <p class="quote-text">&ldquo;${data.content}&rdquo;</p>
        <p class="quote-author">— ${data.author}</p>
      `
    }
  } catch (err) {
    console.error('Quote fetch failed:', err)
    if (loadingEl) loadingEl.style.display = 'none'
    if (contentEl) {
      contentEl.style.display = 'block'
      contentEl.innerHTML = `
        <p class="quote-text">&ldquo;Coffee is a hug in a mug.&rdquo;</p>
        <p class="quote-author">— Brew &amp; Bean</p>
      `
    }
  }
}

/* ----------------------------------------------------------------------------
 * PAGE BOOTSTRAP — runs on every page after the DOM is ready.
 * -------------------------------------------------------------------------- */
const initShared = () => {
  // Inject navbar + footer only where placeholders exist.
  const navMount = document.getElementById('navMount')
  const footerMount = document.getElementById('footerMount')
  if (navMount) navMount.replaceWith(buildNavbar())
  if (footerMount) footerMount.replaceWith(buildFooter())

  updateCartBadge()
  wireHamburger()
  wireAddToCartButtons()
  wireNewsletter()
  renderTestimonials()
  fetchCoffeeQuote()

  // Reveal-on-scroll animations (small IntersectionObserver usage).
  const revealEls = document.querySelectorAll('.reveal')
  if (revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    revealEls.forEach((el) => observer.observe(el))
  }
}

// Use the 'DOMContentLoaded' event so the script works however it is loaded.
document.addEventListener('DOMContentLoaded', initShared)

/* Export shared helpers for other JS modules (ES modules). */
export {
  menuItems, testimonials,
  loadCart, saveCart, cartCount, addToCart, changeQty, removeFromCart, findMenuItem,
  buildNavbar, buildFooter, updateCartBadge, pulseCartBadge,
  createProductCard, starRow, formatPrice, wireAddToCartButtons,
  fetchCoffeeQuote,
}
