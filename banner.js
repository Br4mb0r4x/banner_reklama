// Jemný pohyb atmosféry; animace zůstává funkční i bez JavaScriptu díky CSS.
document.querySelector('.banner')?.addEventListener('mouseenter', () => {
  document.querySelector('.banner')?.classList.add('is-hovered');
});
document.querySelector('.banner')?.addEventListener('mouseleave', () => {
  document.querySelector('.banner')?.classList.remove('is-hovered');
});
