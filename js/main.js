let days = [];
const grid = document.getElementById('grid');
const root = document.documentElement;

const S = 56;
const G = 20;
const ROWS = 7;
const USER = 'ryoucafe';
const delay = 1000; // ms
const card = document.getElementById('card');

const tooltip = document.getElementById('tooltip');

function buildGrid() {
  grid.innerHTML = '';

  const W = root.clientWidth;

  const cols = Math.floor((W - G) / (S + G));
  const used = cols * S + (cols + 1) * G;
  const scale = W / used;
  const size = S * scale;
  const gap = G * scale;

  root.style.setProperty('--size', size + 'px');
  root.style.setProperty('--gap', gap + 'px');

  if (days.length > 0) {
    const weeks = Math.ceil(days.length / 7);
    const start = Math.max(0, weeks - cols) * 7;
    const shown = days.slice(start);
    for (const day of shown) {
      const cell = document.createElement('div');
      cell.className = 'cell l' + day.level;
      cell.dataset.count = day.count;
      cell.dataset.date = day.date;
      cell.style.setProperty('--delay', Math.random() * delay + 'ms');
      grid.appendChild(cell);
    }
  } else {
    for (let i = 0; i < cols * ROWS; i++) {
      const cell = document.createElement('div');
      cell.className = 'cell l0';
      grid.appendChild(cell);
      cell.style.setProperty('--delay', Math.random() * delay + 'ms');
    }
}
}

;

async function loadDays() {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`);
    const data = await res.json();
    days = data.contributions || [];

    const total = data.total && data.total.lastYear;
    if (total !== undefined) {
      document.getElementById('stats').textContent =
        `Last 52 weeks · ${total.toLocaleString('en-US')} contributions`;
    }
  } catch (err) {
  }
  buildGrid();
}
loadDays();


let timer;
window.addEventListener('resize', () => {
  clearTimeout(timer);
  timer = setTimeout(buildGrid, 150);
});

let tipTimer;

grid.addEventListener('mouseover', (e) => {
  const cell = e.target.closest('.cell');
  clearTimeout(tipTimer);                 // cancel any pending show
  tooltip.classList.remove('show');       // hide while moving

  if (!cell || !cell.dataset.date) return;

  tipTimer = setTimeout(() => {
    tooltip.textContent = `${cell.dataset.count} contributions on ${cell.dataset.date}`;

    const r = cell.getBoundingClientRect();
    const w = tooltip.offsetWidth;
    const h = tooltip.offsetHeight;
    const M = 8; // space between tooltip and square / screen edge

    // centered above the square
    let left = r.left + r.width / 2 - w / 2;
    let top = r.top - h - M;

    // no room above: put it below
    if (top < M) top = r.bottom + M;

    // keep inside the screen left/right
    left = Math.max(M, Math.min(left, root.clientWidth - w - M));

    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
    tooltip.classList.add('show');
  }, 75);
});

grid.addEventListener('click', (e) => {
  const cell = e.target.closest('.cell');
  if (!cell || !cell.dataset.date || cell.dataset.count === '0') return;
  e.stopPropagation();


  card.innerHTML = '';
  addLine(cell.dataset.date);
  addLine(`${cell.dataset.count} contributions`);

  card.classList.add('open');
  tooltip.classList.remove('show');
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCard();
});

document.addEventListener('click', (e) => {
  if (!card.contains(e.target)) closeCard();
});


function addLine(text) {
  const p = document.createElement('p');
  p.textContent = text;
  card.appendChild(p);
}

function closeCard() {
  card.classList.remove('open')
}



grid.addEventListener('mouseleave', () => {
  clearTimeout(tipTimer);
  tooltip.classList.remove('show');
});

function glowRandom() {
  const active = grid.querySelectorAll('.cell:not(.l0)');
  if (active.length === 0) return;
  const cell = active[Math.floor(Math.random() * active.length)];
  cell.classList.add('glow');
  setTimeout(() => {
    cell.classList.remove('glow');
  }, 1200);
}

setInterval(glowRandom, 200);
