const grid = document.getElementById('grid');
const root = document.documentElement;

const S = 56; // design square size
const G = 20; // design gap
const ROWS = 7;

function buildGrid() {
  grid.innerHTML = '';

  const W = root.clientWidth;

  const cols  = Math.floor((W - G) / (S + G));
  const used  = cols * S + (cols + 1) * G;
  const scale = W / used;
  const size  = S * scale;
  const gap   = G * scale;

  // on :root so #fade can use them too
  root.style.setProperty('--size', size + 'px');
  root.style.setProperty('--gap', gap + 'px');

  for (let i = 0; i < cols * ROWS; i++) {
    const level = Math.floor(Math.random() * 5);
    const cell = document.createElement('div');
    cell.className = `cell l${level}`;
    grid.appendChild(cell);
  }
}

buildGrid();

let timer;
window.addEventListener('resize', () => {
  clearTimeout(timer);
  timer = setTimeout(buildGrid, 150);
});
