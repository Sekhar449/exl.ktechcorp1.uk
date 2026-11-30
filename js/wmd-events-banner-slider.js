(function () {
  const root = document.querySelector('.mev-hero');
  if (!root) return;
  const vp = root.querySelector('.mev-viewport');
  const track = root.querySelector('.mev-track');
  const slides = [...track.children];
  const up = root.querySelector('.mev-up');
  const down = root.querySelector('.mev-down');
  const dots = root.querySelector('.mev-indicators');
  const mq = window.matchMedia('(min-width: 992px)');
  const n = slides.length;
  let idx = 0, startPos = 0, delta = 0, dragging = false, moved = false;

  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Go to event ${i + 1}`);
    b.addEventListener('click', () => go(i));
    dots.appendChild(b);
  });

  const vertical = () => mq.matches;
  const maxIdx = () => (vertical() ? n - 2 : n - 1);
  const step = () => {
    const s = slides[0];
    const gap = parseFloat(getComputedStyle(track).rowGap) || 0;
    return vertical() ? s.offsetHeight + gap : s.offsetWidth + gap;
  };

  function render(offset = 0) {
    let t = -idx * step();
    if (!vertical()) t = Math.max(t, vp.clientWidth - track.scrollWidth);
    t += offset;
    track.style.transform = vertical() ? `translate3d(0,${t}px,0)` : `translate3d(${t}px,0,0)`;
  }

  function update() {
    render();
    up.hidden = idx <= 0;
    down.hidden = idx >= maxIdx();
    [...dots.children].forEach((d, i) => {
      d.classList.toggle('active', i === idx);
      d.toggleAttribute('aria-current', i === idx);
    });
    slides.forEach((s, i) => {
      const visible = vertical() ? i >= idx && i <= idx + 1 : i >= idx && i <= idx + 1;
      s.toggleAttribute('inert', !visible);
      s.setAttribute('aria-hidden', String(!visible));
    });
  }

  function go(i) {
    idx = Math.max(0, Math.min(maxIdx(), i));
    update();
  }

  up.addEventListener('click', () => go(idx - 1));
  down.addEventListener('click', () => go(idx + 1));

  vp.addEventListener('keydown', (e) => {
    const next = vertical() ? 'ArrowDown' : 'ArrowRight';
    const prev = vertical() ? 'ArrowUp' : 'ArrowLeft';
    if (e.key === next) { e.preventDefault(); go(idx + 1); }
    else if (e.key === prev) { e.preventDefault(); go(idx - 1); }
  });

  const pos = (e) => (vertical() ? e.clientY : e.clientX);

  vp.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragging = true; moved = false; delta = 0; startPos = pos(e);
    track.classList.add('no-anim');
    vp.classList.add('dragging');
    vp.setPointerCapture(e.pointerId);
  });

  vp.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    delta = pos(e) - startPos;
    if (Math.abs(delta) > 5) moved = true;
    render(delta);
  });

  function end() {
    if (!dragging) return;
    dragging = false;
    track.classList.remove('no-anim');
    vp.classList.remove('dragging');
    if (Math.abs(delta) >= 50) go(idx + (delta < 0 ? 1 : -1));
    else update();
  }
  vp.addEventListener('pointerup', end);
  vp.addEventListener('pointercancel', end);
  vp.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  vp.addEventListener('dragstart', (e) => e.preventDefault());

  let raf;
  const relayout = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { idx = Math.min(idx, maxIdx()); update(); }); };
  window.addEventListener('resize', relayout);
  update();
})();
