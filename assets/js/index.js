'use strict'

const REG = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*_]).{8,32}$/

// Валідація при вводі
const inputs = document.querySelectorAll('input')

inputs.forEach((input) => {
  input.addEventListener('input', ({ target }) => {
    if (REG.test(target.value)) {
      target.classList.add('valid')
      target.classList.remove('invalid')
    } else {
      target.classList.remove('valid')
      target.classList.add('invalid')
    }
  })
})

// Обробка submit
const form = document.querySelector('#contactForm')

form.addEventListener('submit', (e) => {
  e.preventDefault()

  const data = {
    name: `${form.firstName.value.trim()} ${form.lastName.value.trim()}`,
    email: form.email.value.trim(),
    phone: `${form.phone1.value}${form.phone2.value}${form.phone3.value}`,
    subject: form.subject.value.trim(),
    message: form.message.value.trim().replace(/\s+/g, ' '),
  }

  const result = document.createElement('div')
  result.innerHTML = `
    <p>${data.name}</p>
    <p>${data.email}</p>
    <p>${data.phone}</p>
    <p>${data.subject}</p>
    <p>${data.message}</p>
  `

  form.after(result)
  form.reset()
  inputs.forEach((input) => {
    input.classList.remove('valid', 'invalid')
  })
})
