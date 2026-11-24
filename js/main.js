const grid = document.getElementById('grid');

for (let i = 0; i < 175; i++) {
  const level = Math.floor(Math.random() * 5);
  const cell = document.createElement('div');
  cell.className = `cell l` + level;
  grid.appendChild(cell);
}
