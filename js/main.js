let days = [];

const grid = document.getElementById('grid');
const root = document.documentElement;

const S = 56; // design square size
const G = 20; // design gap
const ROWS = 7;

function buildGrid() {
  grid.innerHTML = '';

  const W = root.clientWidth;

  const cols = Math.floor((W - G) / (S + G));
  const used = cols * S + (cols + 1) * G;
  const scale = W / used;
  const size = S * scale;
  const gap = G * scale;

  // on :root so #fade can use them too
  root.style.setProperty('--size', size + 'px');
  root.style.setProperty('--gap', gap + 'px');

  // PASTE HERE: from `if (days.length > 0) {` down to `} else {`
  if (days.length > 0) {
    const weeks = Math.ceil(days.length / 7);
    const start = Math.max(0, weeks - cols) * 7;
    const shown = days.slice(start);
    for (const day of shown) {
      const cell = document.createElement('div');
      cell.className = 'cell l' + day.level;
      cell.title = `${day.count} contributions on ${day.date}`;
      grid.appendChild(cell);
    }
  } else {
    for (let i = 0; i < cols * ROWS; i++) {
      const cell = document.createElement('div');
      cell.className = 'cell l0';
      grid.appendChild(cell);
    }
}
}

async function loadDays() {
  try {
    const res = await fetch('https://github-contributions-api.jogruber.de/v4/ryoucafe?y=last');
    const data = await res.json();
    days = data.contributions || [];
  } catch (err) {
    // failed: days stays [], the grid shows empty squares
  }
  buildGrid();
}
loadDays();


let timer;
window.addEventListener('resize', () => {
  clearTimeout(timer);
  timer = setTimeout(buildGrid, 150);
});
