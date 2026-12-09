import { routeTotals } from './logic.js';
const panels = [...document.querySelectorAll('[data-stop-panel]')],
  links = [...document.querySelectorAll('[data-stop-link],[data-map-stop]')];
if (panels.length) {
  function select(id) {
    const index = panels.findIndex((p) => p.dataset.stopPanel === id);
    if (index < 0) return;
    for (const panel of panels) panel.hidden = panel.dataset.stopPanel !== id;
    for (const link of links) {
      const on = (link.dataset.stopLink || link.dataset.mapStop) === id;
      link.dataset.selected = String(on);
      if (on) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    }
    const total = routeTotals(
      panels.map((p) => ({
        minutes: Number(p.dataset.minutes),
        distance: Number(p.dataset.distance),
      })),
      index,
    );
    document.getElementById('route-progress').textContent =
      'Stop ' +
      (index + 1) +
      ' of ' +
      panels.length +
      ' · ' +
      total.minutes +
      ' walking minutes from the start · ' +
      (total.distance / 1000).toFixed(1) +
      ' km';
  }
  for (const link of links)
    link.addEventListener('click', (e) => {
      e.preventDefault();
      select(link.dataset.stopLink || link.dataset.mapStop);
    });
  select(panels[0].dataset.stopPanel);
}
