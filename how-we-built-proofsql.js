/* Lightweight static chapter navigation; no backend requests, no user-provided SQL. */
(function () {
  'use strict';
  const tabs = Array.from(document.querySelectorAll('.dtb-tab'));
  const panels = Array.from(document.querySelectorAll('.dtb-panel'));
  const prev = document.getElementById('dtb-prev');
  const next = document.getElementById('dtb-next');
  const fill = document.getElementById('dtb-progress-fill');
  const count = document.getElementById('dtb-step-counter');
  const currentTitle = document.getElementById('dtb-panel-live');
  const names = ['Unify', 'Ask why', 'Design', 'Build', 'Scale', 'Patch', 'Prove'];
  if (tabs.length !== 7 || panels.length !== 7 || !prev || !next || !fill || !count || !currentTitle) return;
  let current = 0;
  function select(index, focus) {
    if (index < 0 || index >= tabs.length) return;
    current = index;
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    });
    fill.style.width = `${((index + 1) / tabs.length) * 100}%`;
    count.textContent = `Chapter ${index + 1} of ${tabs.length} · ${names[index]}`;
    currentTitle.textContent = names[index];
    prev.disabled = index === 0;
    next.disabled = index === tabs.length - 1;
    if (focus) tabs[index].focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i, false));
    tab.addEventListener('keydown', event => {
      let destination = null;
      if (event.key === 'ArrowRight') destination = (i + 1) % tabs.length;
      if (event.key === 'ArrowLeft') destination = (i - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') destination = 0;
      if (event.key === 'End') destination = tabs.length - 1;
      if (destination !== null) {event.preventDefault();select(destination, true);}
    });
  });
  prev.addEventListener('click', () => select(current - 1, false));
  next.addEventListener('click', () => select(current + 1, false));
  select(0, false);
})();
