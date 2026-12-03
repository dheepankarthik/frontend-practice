const openBtn = document.getElementById('open-drawer');
const closeBtn = document.getElementById('close-drawer');
const drawer = document.getElementById('mobile-drawer');
const backdrop = document.getElementById('drawer-backdrop');

function openDrawer() {
  drawer.hidden = false;
  backdrop.hidden = false;
  requestAnimationFrame(() => drawer.classList.add('is-open'));
}

function closeDrawer() {
  drawer.classList.remove('is-open');
  backdrop.hidden = true;
  drawer.addEventListener('transitionend', () => {
    if (!drawer.classList.contains('is-open')) drawer.hidden = true;
  }, { once: true });
}

openBtn.addEventListener('click', openDrawer);
closeBtn.addEventListener('click', closeDrawer);
backdrop.addEventListener('click', closeDrawer);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !drawer.hidden) closeDrawer();
});
