const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle?.addEventListener('click', () => {
  navMenu.classList.toggle('show');
  const expanded = navMenu.classList.contains('show');
  navToggle.setAttribute('aria-expanded', String(expanded));
});

const links = navMenu.querySelectorAll('a');
links.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('show');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});
