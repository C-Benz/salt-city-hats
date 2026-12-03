const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const mobile = window.matchMedia('(max-width: 1080px)');

function setMenu(open, restoreFocus = false) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  toggle.classList.toggle('menu-toggle--open', open);
  nav.classList.toggle('site-nav--open', open);
  nav.inert = mobile.matches && !open;
  document.body.classList.toggle('menu-open', mobile.matches && open);
  if (restoreFocus) toggle.focus();
}

toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') setMenu(false, true);
});
document.addEventListener('click', (event) => {
  if (!nav.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
});
mobile.addEventListener('change', () => setMenu(false));
setMenu(false);
