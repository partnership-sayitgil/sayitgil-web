/* Two films in the existing homepage section. Never autoplay. */
(() => {
  'use strict';
  const section = document.querySelector('[data-films]');
  if (!section) return;
  const tabs = [...section.querySelectorAll('[role="tab"]')];
  const panels = [...section.querySelectorAll('[role="tabpanel"]')];
  function sizePanels() {
    const hidden = panels.map(panel => panel.hidden);
    panels.forEach(panel => { panel.style.minHeight = ''; });
    // On phones let the landscape film use its natural height, without a tall empty stage.
    if (window.matchMedia('(max-width: 720px)').matches) return;
    panels.forEach(panel => { panel.style.minHeight = ''; panel.hidden = false; });
    const height = Math.ceil(Math.max(...panels.map(panel => panel.getBoundingClientRect().height)));
    panels.forEach((panel, index) => { panel.style.minHeight = height + 'px'; panel.hidden = hidden[index]; });
  }
  function reset(panel) {
    const film = panel.querySelector('video');
    film.pause();
    if (film.readyState > 0) film.currentTime = 0;
    film.controls = false;
    panel.querySelector('.recap-start').hidden = false;
  }
  function select(name, focus = false) {
    tabs.forEach(tab => {
      const active = tab.dataset.film === name;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focus) tab.focus();
    });
    panels.forEach(panel => {
      const active = panel.dataset.panel === name;
      if (!active) reset(panel);
      panel.hidden = !active;
    });
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab.dataset.film));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      select(tabs[next].dataset.film, true);
    });
  });
  panels.forEach(panel => {
    const film = panel.querySelector('video');
    const start = panel.querySelector('.recap-start');
    const error = panel.querySelector('.recap-error');
    start.addEventListener('click', async () => {
      film.controls = true;
      start.hidden = true;
      error.hidden = true;
      try { await film.play(); }
      catch (reason) {
        if (!panel.hidden && reason.name !== 'AbortError') {
          reset(panel);
          error.hidden = false;
        }
      }
    });
    film.addEventListener('play', () => {
      if (panel.hidden) { reset(panel); return; }
      document.querySelectorAll('video').forEach(other => { if (other !== film) other.pause(); });
    });
    film.addEventListener('ended', () => reset(panel));
    film.addEventListener('error', () => { reset(panel); error.hidden = false; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) film.pause();
      }).observe(film);
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) panels.forEach(panel => panel.querySelector('video').pause());
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      document.body.classList.toggle('home-film-in-view', entries[0].isIntersecting);
    }).observe(section);
  }
  // 1 February 2027, 00:00 Korea time. The greeting remains available in its tab.
  select(Date.now() < Date.parse('2027-01-31T15:00:00Z') ? 'new-year' : 'recap');
  sizePanels();
  window.addEventListener('resize', sizePanels);
  if (document.fonts) document.fonts.ready.then(sizePanels);
})();
