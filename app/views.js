/**
 * Nusantara Stats - Views
 */
import * as Data from './data.js';
import * as Charts from './charts.js';

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function card(title, value, unit, year, prevValue) {
  const diff = prevValue ? value - prevValue : 0;
  const trend = diff > 0 ? 'up' : diff < 0 ? 'down' : 'stable';
  const trendIcon = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→';
  const trendClass = trend === 'up' ? 'text-up' : trend === 'down' ? 'text-down' : 'text-stable';
  
  return `
    <div class="card">
      <h3>${escapeHtml(title)}</h3>
      <div class="card-value">${escapeHtml(value)}${escapeHtml(unit)}</div>
      <div class="card-meta">
        <span class="card-year">${escapeHtml(year)}</span>
        <span class="card-trend ${trendClass}">${trendIcon} ${Math.abs(diff).toFixed(2)}</span>
      </div>
    </div>
  `;
}

export const home = () => {
  const latest = Data.SERIES[Data.SERIES.length - 1];
  const prev = Data.SERIES[Data.SERIES.length - 2];
  
  return `
    <section id="home">
      <div class="hero">
        <h1>Nusantara Stats</h1>
        <p class="tagline">Independent national statistics for Indonesia, 2015–2024</p>
      </div>
      
      <div class="kpi-grid">
        ${card("Population", latest.population, "m", 2024, prev.population)}
        ${card("GDP Growth", latest.gdpGrowth, "%", 2024, prev.gdpGrowth)}
        ${card("Inflation", latest.inflation, "%", 2024, prev.inflation)}
        ${card("Unemployment", latest.unemployment, "%", 2024, prev.unemployment)}
        ${card("Poverty", latest.poverty, "%", 2024, prev.poverty)}
        ${card("HDI", latest.hdi, "", 2024, prev.hdi)}
      </div>

      <div class="dashboard-charts">
        <div class="chart-container">
          <h3>Population Trend (Millions)</h3>
          ${Charts.lineChart(Data.SERIES, { xKey: 'year', yKey: 'population', title: 'Population Trend' })}
        </div>
        <div class="chart-container">
          <h3>GDP Annual Growth (%)</h3>
          ${Charts.barChart(Data.SERIES, { xKey: 'year', yKey: 'gdpGrowth', title: 'GDP Growth' })}
        </div>
      </div>

      <div class="dashboard-extra">
        <div class="list-section">
          <h3>Top 5 Provinces by Population</h3>
          <ul class="stats-list">
            ${Data.PROVINCES.slice(0, 5).map(p => `<li><span>${escapeHtml(p.name)}</span> <strong>${p.population.toFixed(2)}m</strong></li>`).join("")}
          </ul>
          <a href="#/provinces" class="btn-link">View all provinces →</a>
        </div>
        <div class="list-section">
          <h3>Latest Releases</h3>
          <ul class="stats-list releases">
            ${Data.LATEST_RELEASES.map(r => `<li><small>${escapeHtml(r.date)}</small> <span>${escapeHtml(r.title)}</span></li>`).join("")}
          </ul>
        </div>
      </div>
      <p class="sources-note">Source: ${Data.SOURCES.population}</p>
    </section>
  `;
};

export const population = (state) => {
  const startYear = state.popStartYear || 2015;
  const endYear = state.popEndYear || 2024;
  const filteredData = Data.SERIES.filter(d => d.year >= startYear && d.year <= endYear);

  return `
    <section id="population">
      <h2>Population</h2>
      <div class="controls">
        <label>Range: 
          <select id="pop-start-year">
            ${Data.SERIES.map(d => `<option value="${d.year}" ${d.year == startYear ? 'selected' : ''}>${d.year}</option>`).join("")}
          </select>
          to
          <select id="pop-end-year">
            ${Data.SERIES.map(d => `<option value="${d.year}" ${d.year == endYear ? 'selected' : ''}>${d.year}</option>`).join("")}
          </select>
        </label>
      </div>

      <div class="chart-container large">
        <h3>Population Growth 2015-2024</h3>
        ${Charts.lineChart(filteredData, { xKey: 'year', yKey: 'population', title: 'Population' })}
      </div>

      <div class="row">
        <div class="col">
          <h3>Age Structure (2024)</h3>
          <div class="chart-container">
            ${Charts.hbarChart(Data.AGE_STRUCTURE_2024, { labelKey: 'label', valueKey: 'share', title: 'Age Structure' })}
          </div>
          <p class="note">Median age: ${Data.HEADLINE_2024.medianAge || '30.1'} years.</p>
        </div>
        <div class="col">
          <h3>Top 10 Provinces</h3>
          <table class="small-table">
            <thead><tr><th>Province</th><th>Pop (m)</th></tr></thead>
            <tbody>
              ${Data.PROVINCES.slice(0, 10).map(p => `<tr><td>${escapeHtml(p.name)}</td><td>${p.population.toFixed(2)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
      <p class="sources-note">Source: ${Data.SOURCES.population}</p>
    </section>
  `;
};

export const economy = (state) => {
  const metric = state.econMetric || 'gdpGrowth';
  const metricTitle = metric === 'gdpGrowth' ? 'GDP Growth (%)' : metric === 'inflation' ? 'Inflation (%)' : 'GDP Growth & Inflation (%)';
  
  let chartHtml;
  if (metric === 'both') {
    chartHtml = `
      <div class="chart-container">
        <h4>GDP Growth (%)</h4>
        ${Charts.barChart(Data.SERIES, { xKey: 'year', yKey: 'gdpGrowth', title: 'GDP Growth' })}
      </div>
      <div class="chart-container">
        <h4>Inflation (%)</h4>
        ${Charts.barChart(Data.SERIES, { xKey: 'year', yKey: 'inflation', title: 'Inflation' })}
      </div>
    `;
  } else {
    chartHtml = `
      <div class="chart-container large">
        <h3>${metricTitle}</h3>
        ${Charts.barChart(Data.SERIES, { xKey: 'year', yKey: metric, title: metricTitle })}
      </div>
    `;
  }

  return `
    <section id="economy">
      <h2>Economy</h2>
      <div class="controls">
        <button class="btn ${metric === 'gdpGrowth' ? 'active' : ''}" id="toggle-gdp">GDP Growth</button>
        <button class="btn ${metric === 'inflation' ? 'active' : ''}" id="toggle-inflation">Inflation</button>
        <button class="btn ${metric === 'both' ? 'active' : ''}" id="toggle-both">Both</button>
      </div>

      ${chartHtml}

      <div class="row">
        <div class="col">
          <h3>GDP by Sector (2024 Share %)</h3>
          ${Charts.donutChart(Data.GDP_BY_SECTOR_2024, { labelKey: 'label', valueKey: 'share', title: 'GDP Sectors' })}
          <ul class="legend">
            ${Data.GDP_BY_SECTOR_2024.map((s, i) => `<li><span class="swatch" style="background:${Charts.sliceColor(i)}"></span><span>${escapeHtml(s.label)}</span><strong>${s.share.toFixed(2)}%</strong></li>`).join("")}
          </ul>
        </div>
        <div class="col">
          <h3>Trade Figures (2024)</h3>
          <div class="kpi-mini-grid">
            <div class="mini-card">Exports: $${Data.HEADLINE_2024.exportsBillion}b</div>
            <div class="mini-card">Imports: $${Data.HEADLINE_2024.importsBillion}b</div>
            <div class="mini-card">Surplus: $${Data.HEADLINE_2024.tradeSurplusBillion}b</div>
          </div>
          <h4>Top Exports</h4>
          <ul class="stats-list">
            ${Data.TOP_EXPORTS_2024.map(e => `<li><span>${escapeHtml(e.label)}</span> <strong>$${e.value}b</strong></li>`).join("")}
          </ul>
        </div>
      </div>
      <p class="sources-note">Source: ${Data.SOURCES.economy}</p>
    </section>
  `;
};

export const provinces = (state) => {
  const query = (state.provQuery || "").toLowerCase();
  const sortKey = state.provSortKey || "population";
  const sortDir = state.provSortDir || "desc";

  let list = [...Data.PROVINCES];
  if (query) {
    list = list.filter(p => p.name.toLowerCase().includes(query));
  }
  list.sort((a, b) => {
    let vA = a[sortKey];
    let vB = b[sortKey];
    if (sortKey === 'name') {
      return sortDir === 'asc' ? vA.localeCompare(vB) : vB.localeCompare(vA);
    }
    return sortDir === 'asc' ? vA - vB : vB - vA;
  });

  const selectedProv = state.selectedProvName ? Data.PROVINCES.find(p => p.name === state.selectedProvName) : null;

  return `
    <section id="provinces">
      <h2>Provinces of Indonesia</h2>
      <div class="controls">
        <input type="text" id="prov-search" placeholder="Search province..." value="${escapeHtml(query)}">
      </div>

      <div class="prov-layout">
        <div class="prov-table-container">
          <table class="prov-table">
            <thead>
              <tr>
                <th data-sort="name">Province ${sortKey === 'name' ? (sortDir === 'asc' ? '↑' : '↓') : ''}</th>
                <th data-sort="population">Pop (m) ${sortKey === 'population' ? (sortDir === 'asc' ? '↑' : '↓') : ''}</th>
              </tr>
            </thead>
            <tbody>
              ${list.map(p => `
                <tr class="prov-row ${selectedProv && selectedProv.name === p.name ? 'selected' : ''}" data-name="${escapeHtml(p.name)}">
                  <td>${escapeHtml(p.name)}</td>
                  <td>${p.population.toFixed(2)}</td>
                </tr>
              `).join("")}
            </tbody>
            <tfoot>
              <tr><td><strong>Total</strong></td><td><strong>${Data.PROVINCE_TOTAL_M.toFixed(2)}</strong></td></tr>
            </tfoot>
          </table>
          <p class="note">Sum of rounded province figures; published national total 281.60m.</p>
        </div>
        <div class="prov-detail">
          ${selectedProv ? `
            <h3>${escapeHtml(selectedProv.name)}</h3>
            <div class="detail-card">
              <p>Population: <strong>${selectedProv.population.toFixed(2)} million</strong></p>
              <p>Share of national: <strong>${((selectedProv.population / 281.6) * 100).toFixed(2)}%</strong></p>
            </div>
          ` : `<p class="placeholder">Click a province to see details</p>`}
        </div>
      </div>
      <p class="sources-note">Source: ${Data.SOURCES.population}</p>
    </section>
  `;
};

export const labour = (state) => {
  const metric = state.labourMetric || 'unemployment';
  const metricInfo = {
    unemployment: { key: 'unemployment', title: 'Unemployment Rate (%)', unit: '%' },
    poverty: { key: 'poverty', title: 'Poverty Rate (%)', unit: '%' },
    hdi: { key: 'hdi', title: 'Human Development Index', unit: '' }
  };
  const m = metricInfo[metric];

  return `
    <section id="labour">
      <h2>People & Work</h2>
      <div class="controls">
        <button class="btn ${metric === 'unemployment' ? 'active' : ''}" id="toggle-unemployment">Unemployment</button>
        <button class="btn ${metric === 'poverty' ? 'active' : ''}" id="toggle-poverty">Poverty</button>
        <button class="btn ${metric === 'hdi' ? 'active' : ''}" id="toggle-hdi">HDI</button>
      </div>

      <div class="chart-container large">
        <h3>${m.title}</h3>
        ${Charts.lineChart(Data.SERIES, { xKey: 'year', yKey: m.key, title: m.title })}
      </div>

      <div class="kpi-grid">
        <div class="card">
          <h3>Labour Force</h3>
          <div class="card-value">${Data.HEADLINE_2024.labourForceMillion}m</div>
          <div class="card-meta">Aug 2024</div>
        </div>
        <div class="card">
          <h3>Employed</h3>
          <div class="card-value">${Data.HEADLINE_2024.employedMillion}m</div>
          <div class="card-meta">Aug 2024</div>
        </div>
        <div class="card">
          <h3>Gini Ratio</h3>
          <div class="card-value">${Data.HEADLINE_2024.giniRatio}</div>
          <div class="card-meta">Mar 2024</div>
        </div>
        <div class="card">
          <h3>Life Expectancy</h3>
          <div class="card-value">${Data.HEADLINE_2024.lifeExpectancy}</div>
          <div class="card-meta">Years (2024)</div>
        </div>
      </div>
      <p class="sources-note">Sources: ${Data.SOURCES.labour}, ${Data.SOURCES.social}</p>
    </section>
  `;
};

export const about = () => {
  return `
    <section id="about">
      <h2>About Nusantara Stats</h2>
      <div class="content">
        <p>Nusantara Stats is an independent national statistics portal for Indonesia, providing key social and economic indicators from 2015 to 2024.</p>
        
        <h3>Data Sources</h3>
        <ul>
          <li><strong>BPS (Statistics Indonesia):</strong> Primary source for population, GDP, inflation, labour, and poverty data.</li>
          <li><strong>World Bank:</strong> Supplementary development indicators.</li>
        </ul>

        <h3>Methodology</h3>
        <p>Population figures are mid-year estimates based on the 2020 Population Census. GDP figures are based on current prices and constant prices (2010 base year). Unemployment figures are from the August National Labour Force Survey (Sakernas). Poverty figures are from the March National Socio-Economic Survey (Susenas).</p>

        <p><em>Disclaimer: All figures are as published by the respective agencies. This site is for informational purposes.</em></p>
      </div>
    </section>
  `;
};
