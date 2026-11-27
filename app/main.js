/**
 * Nusantara Stats - Main App
 */
import * as Views from './views.js';

const state = {
  popStartYear: 2015,
  popEndYear: 2024,
  econMetric: 'gdpGrowth',
  labourMetric: 'unemployment',
  provQuery: '',
  provSortKey: 'population',
  provSortDir: 'desc',
  selectedProvName: 'Jawa Barat'
};

const routes = {
  '/': Views.home,
  '/population': Views.population,
  '/economy': Views.economy,
  '/provinces': Views.provinces,
  '/labour': Views.labour,
  '/about': Views.about
};

function render() {
  window.__shotReady = false;
  const path = window.location.hash.slice(1) || '/';
  const viewFn = routes[path] || Views.home;
  const appContainer = document.getElementById('app-content');
  
  appContainer.innerHTML = viewFn(state);
  
  // Set title
  const pageTitle = path === '/' ? 'Home' : path.slice(1).charAt(0).toUpperCase() + path.slice(2);
  document.title = `Nusantara Stats | ${pageTitle}`;

  // Wire up events
  wireEvents(path);
  
  window.__shotReady = true;
}

function wireEvents(path) {
  // Mobile menu
  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.querySelector('nav');
  if (menuBtn && nav) {
    menuBtn.onclick = () => nav.classList.toggle('open');
  }

  // View-specific events
  if (path === '/population') {
    const startSel = document.getElementById('pop-start-year');
    const endSel = document.getElementById('pop-end-year');
    if (startSel) startSel.onchange = (e) => { state.popStartYear = parseInt(e.target.value); render(); };
    if (endSel) endSel.onchange = (e) => { state.popEndYear = parseInt(e.target.value); render(); };
  }

  if (path === '/economy') {
    const gdpBtn = document.getElementById('toggle-gdp');
    const infBtn = document.getElementById('toggle-inflation');
    const bothBtn = document.getElementById('toggle-both');
    if (gdpBtn) gdpBtn.onclick = () => { state.econMetric = 'gdpGrowth'; render(); };
    if (infBtn) infBtn.onclick = () => { state.econMetric = 'inflation'; render(); };
    if (bothBtn) bothBtn.onclick = () => { state.econMetric = 'both'; render(); };
  }

  if (path === '/provinces') {
    const searchInput = document.getElementById('prov-search');
    if (searchInput) {
      searchInput.oninput = (e) => {
        state.provQuery = e.target.value;
        render();
        // render() rebuilds the DOM, so refocus the NEW input and put
        // the caret at the end, otherwise typing stops after one char.
        const next = document.getElementById('prov-search');
        if (next) {
          next.focus();
          next.setSelectionRange(next.value.length, next.value.length);
        }
      };
    }
    
    document.querySelectorAll('.prov-table th').forEach(th => {
      th.onclick = () => {
        const key = th.dataset.sort;
        if (state.provSortKey === key) {
          state.provSortDir = state.provSortDir === 'asc' ? 'desc' : 'asc';
        } else {
          state.provSortKey = key;
          state.provSortDir = 'asc';
        }
        render();
      };
    });

    document.querySelectorAll('.prov-row').forEach(row => {
      row.onclick = () => {
        state.selectedProvName = row.dataset.name;
        render();
      };
    });
  }

  if (path === '/labour') {
    const unempBtn = document.getElementById('toggle-unemployment');
    const povBtn = document.getElementById('toggle-poverty');
    const hdiBtn = document.getElementById('toggle-hdi');
    if (unempBtn) unempBtn.onclick = () => { state.labourMetric = 'unemployment'; render(); };
    if (povBtn) povBtn.onclick = () => { state.labourMetric = 'poverty'; render(); };
    if (hdiBtn) hdiBtn.onclick = () => { state.labourMetric = 'hdi'; render(); };
  }
}

window.onhashchange = render;
window.onload = render;
