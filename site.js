// Tema seçici: gerçek ekran görüntüsünü ve bölüm rengini değiştirir. Hiçbir veri toplanmaz ya da saklanmaz.
(() => {
  const area = document.querySelector('.temalar'); if (!area) return;
  const shot = area.querySelector('.tel img'), note = area.querySelector('.tema-not'), all = [...area.querySelectorAll('.secim button')];
  const pick = b => {
    all.forEach(x => x.setAttribute('aria-pressed', x === b));
    shot.src = b.dataset.img; shot.alt = b.dataset.alt; note.textContent = b.dataset.note;
    area.style.setProperty('--z', b.dataset.z); area.style.setProperty('--y', b.dataset.y); area.style.setProperty('--v', b.dataset.v);
  };
  all.forEach(b => b.addEventListener('click', () => pick(b)));
})();
