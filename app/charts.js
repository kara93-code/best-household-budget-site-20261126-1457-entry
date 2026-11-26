// charts.js — draws the site's charts as inline SVG, from numbers only.
// No chart library, no images: every slice and bar is computed here, so a
// screenshot always shows the same figures the tables show.

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function donut(slices, size) {
  // slices: [{label, value, color}] — values must add up to the total.
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const r = 70, cx = 100, cy = 100, circ = 2 * Math.PI * r;
  let offset = 0;
  const parts = slices.map((s) => {
    const frac = s.value / total;
    const len = frac * circ;
    const out =
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + s.color +
      '" stroke-width="34" stroke-dasharray="' + len.toFixed(2) + ' ' + (circ - len).toFixed(2) +
      '" stroke-dashoffset="' + (-offset).toFixed(2) + '" />';
    offset += len;
    return out;
  }).join('');
  const legend = slices.map((s) =>
    '<div><span class="dot" style="background:' + s.color + '"></span>' + s.label +
    ' — <strong>' + money(s.value) + '</strong> (' + Math.round((s.value / total) * 100) + '%)</div>'
  ).join('');
  return '<div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center">' +
    '<svg width="' + size + '" height="' + size + '" viewBox="0 0 200 200" role="img" aria-label="Spending by category">' +
    '<g transform="rotate(-90 100 100)">' + parts + '</g>' +
    '<text x="100" y="94" text-anchor="middle" font-size="20" font-weight="700" fill="#1e4d3b">' + money(total) + '</text>' +
    '<text x="100" y="114" text-anchor="middle" font-size="11" fill="#5c6b62">spent in November</text></svg>' +
    '<div style="flex:1;min-width:12rem;font-size:.92rem;line-height:1.9">' + legend + '</div></div>';
}

export function budgetBars(rows) {
  // rows: [{label, budget, actual, color}] — a bar per category, capped at
  // 110% of budget so an overspend still fits, flagged in terracotta.
  return rows.map((r) => {
    const pct = Math.min(110, (r.actual / r.budget) * 100);
    const over = r.actual > r.budget;
    return '<div class="bar-row"><span>' + r.label + '</span>' +
      '<span class="bar-track"><span class="bar-fill' + (over ? ' over' : '') +
      '" style="display:block;width:' + pct.toFixed(1) + '%;background:' + r.color + '"></span></span>' +
      '<span class="bar-val">' + money(r.actual) + ' / ' + money(r.budget) + '</span></div>';
  }).join('');
}

export function monthBars(months) {
  // months: [{label, spent}] — simple vertical bars, scaled to the largest.
  const max = Math.max.apply(null, months.map((m) => m.spent)) || 1;
  const bars = months.map((m) => {
    const h = Math.round((m.spent / max) * 120);
    return '<div style="flex:1;text-align:center">' +
      '<div style="font-weight:700">' + money(m.spent) + '</div>' +
      '<div style="height:120px;display:flex;align-items:flex-end;justify-content:center">' +
      '<div style="width:52px;height:' + h + 'px;background:#1e4d3b;border-radius:6px 6px 0 0"></div></div>' +
      '<div style="color:#5c6b62;font-size:.9rem">' + m.label + '</div></div>';
  }).join('');
  return '<div style="display:flex;gap:.6rem;align-items:end">' + bars + '</div>';
}
