const form = document.getElementById('contact-form');
const status = form.querySelector('.form-status');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    status.textContent = 'Please fill out every field before sending.';
    return;
  }

  const subject = encodeURIComponent(`New project inquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:hello@thinkdamon.com?subject=${subject}&body=${body}`;

  status.textContent = "Thanks! Your email client should open — we'll reply within one business day.";
  form.reset();
});
