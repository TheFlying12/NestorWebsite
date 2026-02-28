const nav = document.querySelector('[data-nav]');
const navToggle = document.querySelector('.nav-toggle');
const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}

if (nav && navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const demoForm = document.querySelector('.demo-form');
if (demoForm) {
  demoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Thanks! Demo request captured locally. We can connect this to your backend next.');
    demoForm.reset();
  });
}
