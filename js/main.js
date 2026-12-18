// 1) Menu toggle for phones
const btn = document.getElementById('menu-btn');
const list = document.getElementById('nav-list');
btn.addEventListener('click', function () {
  list.classList.toggle('open');
});

// 2) Form validation (runs only on the contact page)
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();               // stop page reload
    let ok = true;
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    document.getElementById('name-error').textContent = '';
    document.getElementById('email-error').textContent = '';
    document.getElementById('message-error').textContent = '';

    if (name.value.trim() === '') {
      document.getElementById('name-error').textContent = 'Please enter your name.';
      ok = false;
    }
    if (!email.value.includes('@')) {
      document.getElementById('email-error').textContent = 'Please enter a valid email.';
      ok = false;
    }
    if (message.value.trim().length < 10) {
      document.getElementById('message-error').textContent = 'Message must be at least 10 characters.';
      ok = false;
    }
    if (ok) {
      document.getElementById('success').textContent = 'Thank you! Your message was sent.';
      form.reset();
    }
  });
}