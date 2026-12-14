// Interaktivní jemné zvýraznění při najetí; hlavní animace běží přes CSS.
const ad = document.querySelector('.ad');
if (ad) {
  ad.addEventListener('pointermove', (event) => {
    const rect = ad.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    ad.style.setProperty('--pointer-x', `${(x * 100).toFixed(1)}%`);
    ad.style.setProperty('--pointer-y', `${(y * 100).toFixed(1)}%`);
  });
  ad.addEventListener('pointerleave', () => {
    ad.style.removeProperty('--pointer-x');
    ad.style.removeProperty('--pointer-y');
  });
}
