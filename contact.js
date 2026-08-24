// Contact page — form validation with a success message, no reload.
const form    = document.getElementById('contactForm')
const success = document.getElementById('contactSuccess')
const again   = document.getElementById('newMessage')

const setError = (id, msg) => {
  const el = document.getElementById(id)
  el.textContent = msg || ''
}

const validators = {
  name: (v) => v.trim().length < 2 ? 'Please enter your name.' : '',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email.',
  phone: (v) => {
    const val = v.trim()
    if (!val) return '' // optional field
    return /^\d{10}$/.test(val) ? '' : 'Enter a valid 10-digit number.'
  },
  subject: (v) => v.trim().length < 3 ? 'Please add a subject.' : '',
  message: (v) => v.trim().length < 10 ? 'Your message is a little short.' : '',
}

const validateForm = () => {
  let ok = true
  const fields = ['name', 'email', 'phone', 'subject', 'message']
  fields.forEach((field) => {
    const input = form.elements[field]
    const err = validators[field](input.value)
    const cap = field.charAt(0).toUpperCase() + field.slice(1)
    setError('cErr' + cap, err)
    if (err) ok = false
  })
  return ok
}

form.addEventListener('submit', (e) => {
  e.preventDefault()
  if (!validateForm()) return
  form.style.display = 'none'
  success.classList.add('show')
  success.scrollIntoView({ behavior: 'smooth', block: 'center' })
})

again.addEventListener('click', () => {
  form.reset()
  form.style.display = 'block'
  success.classList.remove('show')
})
