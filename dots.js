// colorful dots
const c = document.getElementById('dots-canvas'), ctx = c.getContext('2d');
const N = 20, size = c.width / N;
function paint(i, j, color) {
  ctx.fillStyle = color;
  ctx.fillRect(i * size, j * size, size, size);
  ctx.strokeStyle = 'rgba(168,196,184,0.4)';
  ctx.strokeRect(i * size, j * size, size, size);
}
for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) paint(i, j, '#dceae4');
let pressed = false;
function color(e) {
  const r = c.getBoundingClientRect();
  const i = Math.floor((e.clientX - r.left) / r.width * N);
  const j = Math.floor((e.clientY - r.top) / r.height * N);
  paint(i, j, `hsl(${Math.random() * 360},70%,65%)`);
}
c.addEventListener('pointerdown', e => { pressed = true; color(e); });
c.addEventListener('pointermove', e => { if (pressed) color(e); });
['pointerup', 'pointerleave', 'pointercancel'].forEach(t => c.addEventListener(t, () => pressed = false));
