/* Post Event Analysis · Promo calendar — view logic. Markup: pea-calendar.html (template#view). */
class Page extends TPO.Component {
  renderVals() {
    const spans = [['Jan 26', 4], ['Feb', 4], ['Mar', 5], ['Apr', 4], ['May', 4], ['Jun', 5], ['Jul', 4], ['Aug', 4], ['Sep', 5], ['Oct', 4], ['Nov', 4], ['Dec', 5]];
    const months = []; const bandOf = [];
    spans.forEach(([label, n], mi) => {
      months.push({ label, style: 'grid-column: span ' + n + '; padding-left: 4px' });
      for (let k = 0; k < n; k++) bandOf.push(mi % 2 === 0 ? '#F3F4F9' : 'transparent');
    });
    const start = new Date(2025, 11, 29);
    const mo = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const wk = (i) => { const d = new Date(start.getTime() + i * 7 * 864e5); return d.getDate() + ' ' + mo[d.getMonth()] + ' ' + d.getFullYear(); };
    const ppg = [['PPG1', 'Listerine', 29, 31], ['PPG2', 'Listerine', 23, 44], ['PPG3', 'Listerine', 28, 37], ['PPG4', 'Listerine', 30, 40], ['PPG5', 'Listerine', 29, 30], ['PPG6', 'Listerine', 31, 32], ['PPG7', 'Listerine', 12, 21], ['PPG8', 'Listerine', 10, 22], ['PPG9', 'Listerine', 9, 25], ['PPG10', 'Neutrogena', 29, 38]];
    let ev = 1000;
    const rows = ppg.map(([id, brand, n, depth], pi) => {
      let s = 23 + pi * 37;
      const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
      const idx = Array.from({ length: 52 }, (_, i) => i);
      for (let i = 51; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
      const on = new Set(idx.slice(0, n));
      const cells = idx.map((_, i) => {
        if (!on.has(i)) return { band: 'background:' + bandOf[i] + ';padding:0 1px;height:16px', fill: 'height:100%', tip: 'Week of ' + wk(i) + ' · no promo' };
        if (!on.has(i - 1)) ev += 1;
        const roi = (3 + ((i * 7 + pi * 3) % 50) / 5).toFixed(1);
        return { band: 'background:' + bandOf[i] + ';padding:0 1px;height:16px', fill: 'height:100%;border-radius:2px;background:#A9B4E6', tip: 'E-' + ev + ' · week of ' + wk(i) + ' · ' + depth + '% off · KC ROI ' + roi + 'x' };
      });
      return { id, brand, cells, wk: n };
    });
    return { months, rows };
  }
}

TPO.mount(Page);
