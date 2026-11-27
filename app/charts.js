/**
 * Nusantara Stats - SVG Chart Builders
 */

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

export function sliceColor(i) {
  return `hsl(175, ${40 + (i * 5) % 40}%, ${20 + (i * 5) % 30}%)`;
}

export function lineChart(data, { xKey, yKey, width = 600, height = 300, padding = 40, title = "" } = {}) {
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const minX = Math.min(...data.map(d => d[xKey]));
  const maxX = Math.max(...data.map(d => d[xKey]));
  const minVal = Math.min(...data.map(d => d[yKey]));
  const maxVal = Math.max(...data.map(d => d[yKey]));
  // Data-driven floor so trends stay visible: a 0 baseline would flatten
  // slow-moving series such as population (255-282m) or HDI (69-75).
  // Axis labels always show real values, so nothing is misrepresented.
  let minY = minVal >= 0 ? minVal * 0.9 : minVal * 1.1;
  let maxY = maxVal * 1.1;
  if (maxY - minY < 1e-9) maxY = minY + 1;

  const xPos = (val) => maxX === minX
    ? padding + chartWidth / 2
    : padding + ((val - minX) / (maxX - minX)) * chartWidth;
  const yPos = (val) => height - padding - ((val - minY) / (maxY - minY)) * chartHeight;

  let points = data.map(d => `${xPos(d[xKey])},${yPos(d[yKey])}`).join(" ");

  let svg = `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" class="chart-svg">
    <title>${escapeHtml(title)}</title>
    <rect width="100%" height="100%" fill="none" />
    <g class="grid-lines">
      ${[0, 0.25, 0.5, 0.75, 1].map(p => {
        const y = yPos(minY + p * (maxY - minY));
        return `<line x1="${padding}" y1="${y}" x2="${width - padding}" y2="${y}" stroke="#e2e8f0" stroke-width="1" />
                <text x="${padding - 5}" y="${y + 4}" text-anchor="end" font-size="10" fill="#64748b">${(minY + p * (maxY - minY)).toFixed(1)}</text>`;
      }).join("")}
    </g>
    <path d="M ${points}" fill="none" stroke="#0d9488" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    <g class="data-points">
      ${data.map(d => `<circle cx="${xPos(d[xKey])}" cy="${yPos(d[yKey])}" r="4" fill="#0d9488" />`).join("")}
    </g>
    <g class="x-axis">
      ${data.map(d => `<text x="${xPos(d[xKey])}" y="${height - padding + 15}" text-anchor="middle" font-size="10" fill="#64748b">${d[xKey]}</text>`).join("")}
    </g>
  </svg>`;
  return svg;
}

export function barChart(data, { xKey, yKey, width = 600, height = 300, padding = 40, title = "" } = {}) {
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const minY = Math.min(0, ...data.map(d => d[yKey]));
  const maxY = Math.max(...data.map(d => d[yKey])) * 1.1;

  const xStep = chartWidth / data.length;
  const yPos = (val) => height - padding - ((val - minY) / (maxY - minY)) * chartHeight;
  const zeroY = yPos(0);

  let svg = `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" class="chart-svg">
    <title>${escapeHtml(title)}</title>
    <rect width="100%" height="100%" fill="none" />
    <g class="grid-lines">
      ${[0, 0.25, 0.5, 0.75, 1].map(p => {
        const val = minY + p * (maxY - minY);
        const y = yPos(val);
        return `<line x1="${padding}" y1="${y}" x2="${width - padding}" y2="${y}" stroke="#e2e8f0" stroke-width="1" />
                <text x="${padding - 5}" y="${y + 4}" text-anchor="end" font-size="10" fill="#64748b">${val.toFixed(1)}</text>`;
      }).join("")}
    </g>
    <g class="bars">
      ${data.map((d, i) => {
        const h = Math.abs(yPos(d[yKey]) - zeroY);
        const y = d[yKey] >= 0 ? yPos(d[yKey]) : zeroY;
        return `<rect x="${padding + i * xStep + 5}" y="${y}" width="${xStep - 10}" height="${h}" fill="#0d9488" />`;
      }).join("")}
    </g>
    <g class="x-axis">
      ${data.map((d, i) => `<text x="${padding + i * xStep + xStep / 2}" y="${height - padding + 15}" text-anchor="middle" font-size="10" fill="#64748b">${d[xKey]}</text>`).join("")}
    </g>
  </svg>`;
  return svg;
}

export function hbarChart(data, { labelKey, valueKey, width = 600, height = 300, padding = 40, title = "" } = {}) {
  const chartWidth = width - padding * 2 - 100; // room for labels
  const chartHeight = height - padding * 2;
  const maxV = Math.max(...data.map(d => d[valueKey])) * 1.1;
  const yStep = chartHeight / data.length;

  let svg = `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" class="chart-svg">
    <title>${escapeHtml(title)}</title>
    <g class="bars">
      ${data.map((d, i) => {
        const w = (d[valueKey] / maxV) * chartWidth;
        const y = padding + i * yStep + 5;
        return `
          <text x="${padding}" y="${y + yStep / 2 - 2}" font-size="10" fill="#64748b" text-anchor="start">${escapeHtml(d[labelKey])}</text>
          <rect x="${padding + 100}" y="${y}" width="${w}" height="${yStep - 10}" fill="#0d9488" />
          <text x="${padding + 100 + w + 5}" y="${y + yStep / 2 + 3}" font-size="10" fill="#64748b">${d[valueKey].toFixed(1)}%</text>
        `;
      }).join("")}
    </g>
  </svg>`;
  return svg;
}

export function donutChart(data, { labelKey, valueKey, width = 300, height = 300, title = "" } = {}) {
  const radius = Math.min(width, height) / 2 - 40;
  const centerX = width / 2;
  const centerY = height / 2;
  const total = data.reduce((sum, d) => sum + d[valueKey], 0);

  let currentAngle = -Math.PI / 2;
  const paths = data.map((d, i) => {
    const sliceAngle = (d[valueKey] / total) * 2 * Math.PI;
    const x1 = centerX + radius * Math.cos(currentAngle);
    const y1 = centerY + radius * Math.sin(currentAngle);
    currentAngle += sliceAngle;
    const x2 = centerX + radius * Math.cos(currentAngle);
    const y2 = centerY + radius * Math.sin(currentAngle);
    const largeArc = sliceAngle > Math.PI ? 1 : 0;
    
    // Slice colours come from the shared sliceColor() helper so the
    // legend in views.js always matches the chart exactly.
    const color = sliceColor(i);

    return `<path d="M ${centerX} ${centerY} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z" fill="${color}" stroke="#fff" stroke-width="1" />`;
  }).join("");

  return `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <title>${escapeHtml(title)}</title>
    ${paths}
    <circle cx="${centerX}" cy="${centerY}" r="${radius * 0.6}" fill="#fff" />
    <text x="${centerX}" y="${centerY}" text-anchor="middle" dominant-baseline="middle" font-size="14" font-weight="bold" fill="#1e293b">${total.toFixed(0)}%</text>
  </svg>`;
}
