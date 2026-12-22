(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const colors = ['#ff5166', '#ffd166', '#4fe3a1', '#6cc6ff'];
  const lights = document.getElementById('lights');
  for (let i = 0; i < 16; i++) {
    const bulb = document.createElement('i');
    bulb.style.setProperty('--c', colors[i % 4]);
    bulb.style.animationDelay = `${(i % 4) * 0.45}s`;
    lights.appendChild(bulb);
  }

  const canvas = document.getElementById('sky');
  const ctx = canvas.getContext('2d');
  const flakes = Array.from({ length: 110 }, () => ({
    x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.5
  }));
  let w, h;

  function resize() {
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
    draw();
  }

  function tree(x, base, size) {
    ctx.fillStyle = '#0c3b2e';
    for (let k = 0; k < 3; k++) {
      const top = base - size + k * size * 0.22;
      const half = size * (0.2 + k * 0.07);
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x + half, top + size * 0.45);
      ctx.lineTo(x - half, top + size * 0.45);
      ctx.fill();
    }
    ctx.fillStyle = '#ffd166';
    ctx.fillText('★', x, base - size);
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.textAlign = 'center';
    ctx.font = '18px serif';
    [[0.06, 150], [0.17, 100], [0.83, 115], [0.94, 165]]
      .forEach(([x, s]) => tree(x * w, h - 35, s));
    ctx.fillStyle = '#e8f2fb';
    ctx.beginPath();
    ctx.ellipse(w * 0.25, h + 30, w * 0.55, 80, 0, 0, Math.PI * 2);
    ctx.ellipse(w * 0.8, h + 40, w * 0.55, 85, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffffcc';
    for (const f of flakes) {
      ctx.beginPath();
      ctx.arc(f.x * w, f.y * h, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function snow() {
    for (const f of flakes) {
      f.y = (f.y + f.r * 0.0004) % 1;
      f.x = (f.x + Math.sin(f.y * 20 + f.r) * 0.0003 + 1) % 1;
    }
    draw();
    requestAnimationFrame(snow);
  }

  addEventListener('resize', resize);
  resize();
  if (!still) snow();

  const stage = document.getElementById('stage');
  const envelope = document.getElementById('envelope');
  const letter = document.getElementById('letter');
  let timer;

  envelope.addEventListener('click', () => {
    clearTimeout(timer);
    const open = stage.classList.toggle('open');
    envelope.setAttribute('aria-label', open ? 'Cerrar la carta' : 'Abrir la carta');
    if (!open) { letter.hidden = true; return; }
    timer = setTimeout(() => {
      letter.hidden = false;
      letter.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    }, still ? 0 : 1200);
  });
})();
