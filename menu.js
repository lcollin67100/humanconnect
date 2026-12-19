// Menu sur téléphone : ouvre et ferme la navigation.
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    const ouvert = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(ouvert));
  });
});
