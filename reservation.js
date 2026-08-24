// Reservation page — client-side form validation, no page reload.
// Demonstrates: functions, event listeners, DOM manipulation, form handling,
// arrow functions, and anonymous callback functions.

const form    = document.getElementById('reservationForm')
const success = document.getElementById('reservationSuccess')
const detail  = document.getElementById('successDetail')
const again   = document.getElementById('newReservation')

// Set the minimum date to today so guests can't book in the past.
const dateInput = document.getElementById('resDate')
const today = new Date().toISOString().split('T')[0]
dateInput.min = today

// Helper: show or clear an error message for one field.
const setError = (id, msg) => {
  const el = document.getElementById(id)
  el.textContent = msg || ''
}

// Validation rules return an error string, or '' when the field is valid.
const validators = {
  name: (v) => v.trim().length < 2 ? 'Please enter your full name.' : '',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.',
  phone: (v) => /^\d{10}$/.test(v.trim()) ? '' : 'Enter a valid 10-digit phone number.',
  guests: (v) => {
    const n = Number(v)
    if (!n || n < 1) return 'At least one guest is required.'
    if (n > 20) return 'For groups over 20, please call us directly.'
    return ''
  },
  date: (v) => {
    if (!v) return 'Please choose a date.'
    if (v < today) return 'Date cannot be in the past.'
    return ''
  },
  time: (v) => v ? '' : 'Please choose a time.',
}

// Validate the whole form; return true if everything passes.
const validateForm = () => {
  let ok = true
  const fields = ['name', 'email', 'phone', 'guests', 'date', 'time']
  fields.forEach((field) => {
    const input = form.elements[field]
    const err = validators[field](input.value)
    setError('err' + field.charAt(0).toUpperCase() + field.slice(1), err)
    if (err) ok = false
  })
  return ok
}

// Submit handler — validate, then show a confirmation (no reload).
form.addEventListener('submit', (e) => {
  e.preventDefault()
  if (!validateForm()) {
    // Focus the first field that has an error.
    const firstErr = form.querySelector('.field-error:not(:empty)')
    if (firstErr) {
      const inputId = firstErr.id.replace('err', '').toLowerCase()
      const input = form.elements[inputId.charAt(0).toLowerCase() + inputId.slice(1)]
      if (input) input.focus()
    }
    return
  }

  // Build a friendly confirmation summary.
  const name   = form.elements.name.value.trim()
  const date   = form.elements.date.value
  const time   = form.elements.time.value
  const guests = form.elements.guests.value

  const prettyDate = new Date(date).toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  })

  detail.textContent = `Thank you, ${name}! Your table for ${guests} is reserved for ${prettyDate} at ${time}. We can't wait to host you.`

  form.style.display = 'none'
  success.classList.add('show')
  success.scrollIntoView({ behavior: 'smooth', block: 'center' })
})

// Let the user book another table without reloading the page.
again.addEventListener('click', () => {
  form.reset()
  form.style.display = 'block'
  success.classList.remove('show')
  dateInput.min = today
})
