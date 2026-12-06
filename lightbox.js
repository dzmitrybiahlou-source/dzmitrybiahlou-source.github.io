(() => {
  const box = document.querySelector('.lightbox');
  if (!box || !box.showModal) return;
  const img = box.querySelector('img');
  const count = box.querySelector('.lightbox-count');
  let set = [];
  let index = 0;
  let opener;

  const show = i => {
    index = (i + set.length) % set.length;
    const link = set[index];
    img.src = link.href;
    img.alt = link.querySelector('img')?.alt || '';
    count.textContent = `${index + 1} / ${set.length}`;
    const single = set.length < 2;
    box.querySelector('.lb-prev').hidden = single;
    box.querySelector('.lb-next').hidden = single;
  };

  document.querySelectorAll('.gallery').forEach(gallery => {
    const links = [...gallery.querySelectorAll('a.ph')];
    links.forEach((link, i) => link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      set = links;
      show(i);
      box.showModal();
    }));
  });

  box.querySelector('.lb-close').addEventListener('click', () => box.close());
  box.querySelector('.lb-prev').addEventListener('click', () => show(index - 1));
  box.querySelector('.lb-next').addEventListener('click', () => show(index + 1));
  box.addEventListener('click', event => { if (event.target === box) box.close(); });
  box.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
  box.addEventListener('close', () => { img.removeAttribute('src'); opener?.focus({ preventScroll: true }); });

  let startX = null;
  box.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();
