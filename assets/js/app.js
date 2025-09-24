/* Krishi Bazaar - Market Price Tracker (India)
   Lightweight static SPA with filtering, sorting, and charting.
*/

const state = {
  crops: [],
  tools: [],
  filteredCrops: [],
  filteredTools: [],
  cropChart: null,
  activeTab: 'crops'
};

const els = {
  year: null,
  tabs: { crops: null, tools: null },
  panels: { crops: null, tools: null },
  offlineBadge: null,
  // crop filters
  filterCrop: null,
  filterState: null,
  filterMarket: null,
  filterVariety: null,
  filterStart: null,
  filterEnd: null,
  searchCrops: null,
  sortCrops: null,
  btnResetCrops: null,
  tableCropsBody: null,
  // tools filters
  filterToolCategory: null,
  searchTools: null,
  sortTools: null,
  btnResetTools: null,
  tableToolsBody: null,
  cropChart: null,
};

function select(selector) { return document.querySelector(selector); }

async function boot() {
  cacheDom();
  initUi();
  await loadData();
  populateCropFilters();
  populateToolsFilters();
  applyCropFilters();
  applyToolsFilters();
  setupEvents();
  renderCropChart();
}

function cacheDom() {
  els.year = select('#year');
  els.offlineBadge = select('#offlineBadge');
  els.tabs.crops = select('#tabCrops');
  els.tabs.tools = select('#tabTools');
  els.panels.crops = select('#panelCrops');
  els.panels.tools = select('#panelTools');

  // crop
  els.filterCrop = select('#filterCrop');
  els.filterState = select('#filterState');
  els.filterMarket = select('#filterMarket');
  els.filterVariety = select('#filterVariety');
  els.filterStart = select('#filterStart');
  els.filterEnd = select('#filterEnd');
  els.searchCrops = select('#searchCrops');
  els.sortCrops = select('#sortCrops');
  els.btnResetCrops = select('#btnResetCrops');
  els.tableCropsBody = select('#tableCrops tbody');
  els.cropChart = select('#cropChart');

  // tools
  els.filterToolCategory = select('#filterToolCategory');
  els.searchTools = select('#searchTools');
  els.sortTools = select('#sortTools');
  els.btnResetTools = select('#btnResetTools');
  els.tableToolsBody = select('#tableTools tbody');
}

function initUi() {
  if (els.year) els.year.textContent = new Date().getFullYear();
  handleConnectivity();
}

function handleConnectivity() {
  function updateBadge() {
    const isOnline = navigator.onLine;
    if (els.offlineBadge) {
      els.offlineBadge.hidden = isOnline;
    }
  }
  window.addEventListener('online', updateBadge);
  window.addEventListener('offline', updateBadge);
  updateBadge();
}

async function loadData() {
  const [cropsRes, toolsRes] = await Promise.all([
    fetch('/data/crops.json'),
    fetch('/data/tools.json')
  ]);
  const [crops, tools] = await Promise.all([
    cropsRes.json(),
    toolsRes.json()
  ]);
  state.crops = normalizeCropData(crops);
  state.tools = normalizeToolData(tools);
}

function normalizeCropData(rows) {
  return rows.map(r => ({
    date: r.date,
    crop: r.crop,
    variety: r.variety,
    state: r.state,
    district: r.district,
    market: r.market,
    min: Number(r.min),
    modal: Number(r.modal),
    max: Number(r.max),
    unit: r.unit || '₹/Quintal'
  }));
}

function normalizeToolData(rows) {
  return rows.map(r => ({
    category: r.category,
    name: r.name,
    brandModel: r.brandModel,
    price: Number(r.price),
    unit: r.unit || 'per unit',
    updated: r.updated,
    notes: r.notes || ''
  }));
}

function populateSelect(selectEl, values, placeholder) {
  const unique = Array.from(new Set(values.filter(Boolean))).sort((a, b) => a.localeCompare(b));
  selectEl.innerHTML = '';
  const optAll = document.createElement('option');
  optAll.value = '';
  optAll.textContent = placeholder || 'All';
  selectEl.appendChild(optAll);
  for (const v of unique) {
    const opt = document.createElement('option');
    opt.value = v;
    opt.textContent = v;
    selectEl.appendChild(opt);
  }
}

function populateCropFilters() {
  populateSelect(els.filterCrop, state.crops.map(c => c.crop), 'All Crops');
  populateSelect(els.filterState, state.crops.map(c => c.state), 'All States');
  populateSelect(els.filterMarket, state.crops.map(c => c.market), 'All Markets');
  populateSelect(els.filterVariety, state.crops.map(c => c.variety), 'All Varieties');
}

function populateToolsFilters() {
  populateSelect(els.filterToolCategory, state.tools.map(t => t.category), 'All Categories');
}

function setupEvents() {
  els.tabs.crops.addEventListener('click', () => switchTab('crops'));
  els.tabs.tools.addEventListener('click', () => switchTab('tools'));

  // crop filter handlers
  [els.filterCrop, els.filterState, els.filterMarket, els.filterVariety, els.filterStart, els.filterEnd]
    .forEach(el => el.addEventListener('change', () => { applyCropFilters(); renderCropChart(); }));
  els.searchCrops.addEventListener('input', () => { applyCropFilters(); renderCropChart(); });
  els.sortCrops.addEventListener('change', () => { applyCropFilters(); renderCropChart(); });
  els.btnResetCrops.addEventListener('click', () => { resetCropFilters(); applyCropFilters(); renderCropChart(); });

  // tools filter handlers
  els.filterToolCategory.addEventListener('change', applyToolsFilters);
  els.searchTools.addEventListener('input', applyToolsFilters);
  els.sortTools.addEventListener('change', applyToolsFilters);
  els.btnResetTools.addEventListener('click', () => { resetToolsFilters(); applyToolsFilters(); });
}

function switchTab(tab) {
  state.activeTab = tab;
  const isCrops = tab === 'crops';
  els.tabs.crops.classList.toggle('active', isCrops);
  els.tabs.tools.classList.toggle('active', !isCrops);
  els.panels.crops.classList.toggle('active', isCrops);
  els.panels.tools.classList.toggle('active', !isCrops);
  els.panels.tools.hidden = isCrops;
  els.panels.crops.hidden = !isCrops;
}

function applyCropFilters() {
  const q = (els.searchCrops.value || '').toLowerCase();
  const crop = els.filterCrop.value;
  const st = els.filterState.value;
  const mk = els.filterMarket.value;
  const vr = els.filterVariety.value;
  const start = els.filterStart.value ? new Date(els.filterStart.value) : null;
  const end = els.filterEnd.value ? new Date(els.filterEnd.value) : null;

  let rows = state.crops.filter(r => (
    (!crop || r.crop === crop) &&
    (!st || r.state === st) &&
    (!mk || r.market === mk) &&
    (!vr || r.variety === vr)
  ));

  if (start) rows = rows.filter(r => new Date(r.date) >= start);
  if (end) rows = rows.filter(r => new Date(r.date) <= end);

  if (q) {
    rows = rows.filter(r => (
      r.crop.toLowerCase().includes(q) ||
      r.variety.toLowerCase().includes(q) ||
      r.state.toLowerCase().includes(q) ||
      r.district.toLowerCase().includes(q) ||
      r.market.toLowerCase().includes(q)
    ));
  }

  const [key, dir] = els.sortCrops.value.split(':');
  rows.sort((a, b) => {
    let va, vb;
    if (key === 'date') { va = new Date(a.date).getTime(); vb = new Date(b.date).getTime(); }
    else if (key === 'price') { va = a.modal; vb = b.modal; }
    else { va = 0; vb = 0; }
    return dir === 'asc' ? va - vb : vb - va;
  });

  state.filteredCrops = rows;
  renderCropTable(rows);
}

function renderCropTable(rows) {
  const tbody = els.tableCropsBody;
  tbody.innerHTML = '';
  const formatter = new Intl.NumberFormat('en-IN');
  for (const r of rows) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${r.date}</td>
      <td>${r.crop}</td>
      <td>${r.variety}</td>
      <td>${r.state}</td>
      <td>${r.district}</td>
      <td>${r.market}</td>
      <td>₹${formatter.format(r.min)}</td>
      <td>₹${formatter.format(r.modal)}</td>
      <td>₹${formatter.format(r.max)}</td>
      <td>${r.unit}</td>
    `;
    tbody.appendChild(tr);
  }
}

function resetCropFilters() {
  els.filterCrop.value = '';
  els.filterState.value = '';
  els.filterMarket.value = '';
  els.filterVariety.value = '';
  els.filterStart.value = '';
  els.filterEnd.value = '';
  els.searchCrops.value = '';
  els.sortCrops.value = 'date:desc';
}

function applyToolsFilters() {
  const q = (els.searchTools.value || '').toLowerCase();
  const cat = els.filterToolCategory.value;
  let rows = state.tools.filter(t => (!cat || t.category === cat));
  if (q) {
    rows = rows.filter(t => (
      t.name.toLowerCase().includes(q) ||
      t.brandModel.toLowerCase().includes(q) ||
      (t.notes || '').toLowerCase().includes(q)
    ));
  }

  const [key, dir] = els.sortTools.value.split(':');
  rows.sort((a, b) => {
    let va, vb;
    if (key === 'price') { va = a.price; vb = b.price; }
    else if (key === 'date') { va = new Date(a.updated).getTime(); vb = new Date(b.updated).getTime(); }
    else { va = 0; vb = 0; }
    return dir === 'asc' ? va - vb : vb - va;
  });

  state.filteredTools = rows;
  renderToolsTable(rows);
}

function renderToolsTable(rows) {
  const tbody = els.tableToolsBody;
  tbody.innerHTML = '';
  const formatter = new Intl.NumberFormat('en-IN');
  for (const r of rows) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${r.category}</td>
      <td>${r.name}</td>
      <td>${r.brandModel}</td>
      <td>₹${formatter.format(r.price)}</td>
      <td>${r.unit}</td>
      <td>${r.updated}</td>
      <td>${r.notes}</td>
    `;
    tbody.appendChild(tr);
  }
}

function resetToolsFilters() {
  els.filterToolCategory.value = '';
  els.searchTools.value = '';
  els.sortTools.value = 'price:asc';
}

function renderCropChart() {
  const rows = state.filteredCrops.length ? state.filteredCrops : state.crops;
  const byDate = new Map();
  for (const r of rows) {
    const key = r.date;
    const stats = byDate.get(key) || { sum: 0, count: 0 };
    stats.sum += r.modal;
    stats.count += 1;
    byDate.set(key, stats);
  }
  const dates = Array.from(byDate.keys()).sort((a, b) => new Date(a) - new Date(b));
  const values = dates.map(d => Math.round(byDate.get(d).sum / byDate.get(d).count));

  const data = {
    labels: dates,
    datasets: [{
      label: 'Average Modal Price (₹/Quintal)',
      data: values,
      borderColor: '#22c55e',
      backgroundColor: 'rgba(34,197,94,0.15)',
      tension: 0.3,
      fill: true,
      pointRadius: 2
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true, labels: { color: '#e2e8f0' } },
      tooltip: { callbacks: { label: ctx => `₹${new Intl.NumberFormat('en-IN').format(ctx.parsed.y)}` } }
    },
    scales: {
      x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(148,163,184,0.15)' } },
      y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(148,163,184,0.15)' } }
    }
  };

  const ctx = els.cropChart.getContext('2d');
  if (state.cropChart) state.cropChart.destroy();
  state.cropChart = new Chart(ctx, { type: 'line', data, options });
}

document.addEventListener('DOMContentLoaded', boot);

