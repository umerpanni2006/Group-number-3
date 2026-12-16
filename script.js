// Returns the element with the given id (null if this page does not have it)
function byId(id) { return document.getElementById(id); }

// 1. Current year in the footer
byId('year').textContent = new Date().getFullYear();

// 2. Dark / light mode (Bootstrap 5.3 colour modes)
function setTheme(theme) {
  document.documentElement.setAttribute('data-bs-theme', theme);
  try { localStorage.setItem('theme', theme); } catch (e) {}
}
try { setTheme(localStorage.getItem('theme') || 'light'); } catch (e) {}
byId('themeBtn').addEventListener('click', function () {
  const isDark = document.documentElement.getAttribute('data-bs-theme') === 'dark';
  setTheme(isDark ? 'light' : 'dark');
});

// 3. Back to top button
window.addEventListener('scroll', function () {
  byId('topBtn').classList.toggle('d-none', window.scrollY < 300);
});
byId('topBtn').addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 4. Greeting based on time of day (Home)
if (byId('greeting')) {
  const hour = new Date().getHours();
  let text = 'Good evening!';
  if (hour < 12) { text = 'Good morning!'; }
  else if (hour < 17) { text = 'Good afternoon!'; }
  byId('greeting').textContent = text;
}

// 5. Search / filter tours (Tours)
if (byId('search')) {
  byId('search').addEventListener('input', function () {
    const word = this.value.trim().toLowerCase();
    let found = 0;
    document.querySelectorAll('.tour-item').forEach(function (item) {
      const match = item.dataset.name.includes(word);
      item.classList.toggle('d-none', !match);
      if (match) { found++; }
    });
    byId('noResult').classList.toggle('d-none', found > 0);
  });
}

// 6. Trip cost calculator with 10% group discount (Tours)
function calculate() {
  const price = Number(byId('calcTour').value);
  const people = Number(byId('people').value);
  if (!Number.isInteger(people) || people < 1) {
    byId('total').textContent = 'Enter a whole number of people (1 or more).';
    return;
  }
  let total = price * people;
  if (people >= 5) { total = total * 0.9; }
  byId('total').textContent = 'Total: PKR ' + Math.round(total).toLocaleString('en-US') +
    (people >= 5 ? ' (10% group discount applied)' : '');
}
if (byId('calcTour')) {
  byId('calcTour').addEventListener('change', calculate);
  byId('people').addEventListener('input', calculate);
  calculate();
}

// 7. Image lightbox (Gallery)
document.querySelectorAll('.gallery-btn').forEach(function (button) {
  button.addEventListener('click', function () {
    const img = button.querySelector('img');
    byId('lightImg').src = img.src;
    byId('lightImg').alt = img.alt;
    byId('lightTitle').textContent = img.alt;
  });
});

// 8. Form validation and character counter (Contact)
function check(id, isValid, message) {
  const field = byId(id);
  field.classList.toggle('is-invalid', !isValid);
  field.nextElementSibling.textContent = isValid ? '' : message;
  return isValid;
}
if (byId('contactForm')) {
  byId('message').addEventListener('input', function () {
    byId('count').textContent = this.value.length;
  });
  byId('contactForm').addEventListener('submit', function (event) {
    event.preventDefault();
    const value = function (id) { return byId(id).value.trim(); };
    const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD
    const results = [
      check('name', value('name') !== '', 'Please enter your name.'),
      check('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email')), 'Enter a valid email.'),
      check('phone', /^03\d{9}$/.test(value('phone')), 'Enter 11 digits starting with 03.'),
      check('date', value('date') >= today, 'Choose today or a future date.'),
      check('message', value('message').length >= 10, 'Message needs at least 10 characters.')
    ];
    const allValid = results.every(Boolean);
    byId('success').classList.toggle('d-none', !allValid);
    if (allValid) {
      this.reset();
      byId('count').textContent = 0;
    }
  });
}
