import { read, save, download } from './device.js';
const panels = [...document.querySelectorAll('[data-stop-panel]')];
function move(delta) {
  const index = panels.findIndex((p) => !p.hidden);
  const next = Math.max(0, Math.min(panels.length - 1, index + delta));
  document
    .querySelector('[data-stop-link="' + panels[next].dataset.stopPanel + '"]')
    .click();
}
document
  .getElementById('previous-stop')
  .addEventListener('click', () => move(-1));
document.getElementById('next-stop').addEventListener('click', () => move(1));
document
  .getElementById('print-route')
  .addEventListener('click', () => window.print());
let visited = read('waypoint:visited', []);
if (!Array.isArray(visited)) visited = [];
for (const c of document.querySelectorAll('[data-visited]')) {
  c.checked = visited.includes(c.dataset.visited);
  function update() {
    document.querySelector(
      '[data-map-stop="' + c.dataset.visited + '"]',
    ).dataset.visited = String(c.checked);
  }
  c.addEventListener('change', () => {
    visited = c.checked
      ? [...new Set([...visited, c.dataset.visited])]
      : visited.filter((s) => s !== c.dataset.visited);
    save('waypoint:visited', visited);
    update();
  });
  update();
}
