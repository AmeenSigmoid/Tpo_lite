/* Recommendations · Calendars — view logic. Markup: rec-calendars.html (template#view). */
class Page extends TPO.Component {
  state = { currency: 'local', view: 'compare' };
  renderVals() {
    const usd = this.state.currency === 'usd';
    const sym = usd ? '$' : 'RM ';
    const m = (k, signed) => {
      const v = usd ? k / 4.4 : k;
      const a = Math.abs(v);
      const sign = signed ? (v < 0 ? '−' : '+') : '';
      const s = a >= 1000 ? (a / 1000).toFixed(2) + 'M' : Math.round(a) + 'K';
      return sign + sym + s;
    };
    const spans = [['Jul 27', 4], ['Aug', 4], ['Sep', 5], ['Oct', 4], ['Nov', 4], ['Dec', 5], ['Jan 28', 4], ['Feb', 4], ['Mar', 5], ['Apr', 4], ['May', 4], ['Jun', 5]];
    const months = []; const bandOf = [];
    spans.forEach(([label, n], mi) => {
      months.push({ label, style: 'grid-column: span ' + n + '; padding-left: 4px' });
      for (let k = 0; k < n; k++) bandOf.push(mi % 2 === 0 ? '#F3F4F9' : 'transparent');
    });
    const start = new Date(2027, 6, 5);
    const wk = (i) => { const d = new Date(start.getTime() + i * 7 * 864e5); return d.getDate() + ' ' + ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()] + ' ' + d.getFullYear(); };
    const col = { cur: '#A9B4E6', deep: '#2E2EC9', shallow: '#F28C3C', add: '#1F7A55', dur: '#7A5BC7', move: '#22A39A', same: '#C9CDDB' };
    const word = { deep: 'Deeper discount', shallow: 'Shallower discount', add: 'New promo week', dur: 'Longer duration', move: 'Retimed', same: 'Unchanged' };
    const cell = (i, kind, tip) => ({
      band: 'background:' + bandOf[i] + ';padding:0 1px;height:16px',
      fill: kind ? 'height:100%;border-radius:2px;background:' + col[kind] : 'height:100%',
      tip
    });
    const ppg = [['PPG1', 'Listerine', 29, 31], ['PPG2', 'Listerine', 23, 44], ['PPG3', 'Listerine', 28, 37], ['PPG4', 'Listerine', 30, 40], ['PPG5', 'Listerine', 29, 30], ['PPG6', 'Listerine', 31, 32], ['PPG7', 'Listerine', 12, 21], ['PPG8', 'Listerine', 10, 22], ['PPG9', 'Listerine', 9, 25], ['PPG10', 'Neutrogena', 29, 38]];
    const view = this.state.view;
    const rows = ppg.map(([id, brand, nCur, depth], pi) => {
      let s = 23 + pi * 37;
      const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
      const idx = Array.from({ length: 52 }, (_, i) => i);
      for (let i = 51; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
      const curSet = new Set(idx.slice(0, nCur));
      const opt = new Array(52).fill(null);
      const optDepth = new Array(52).fill(null);
      let kept = 0;
      idx.slice(0, nCur).forEach((w) => {
        if (rnd() < 0.22) return;
        const r = rnd();
        let k = r < 0.35 ? 'deep' : r < 0.8 ? 'shallow' : r < 0.86 ? 'dur' : r < 0.92 ? 'move' : 'same';
        let target = w;
        if (k === 'move' && w < 51 && !curSet.has(w + 1) && !opt[w + 1]) target = w + 1;
        else if (k === 'move') k = 'same';
        opt[target] = k;
        optDepth[target] = k === 'deep' ? depth + 5 + Math.round(rnd() * 4) : k === 'shallow' ? depth - 2 - Math.round(rnd() * 4) : depth;
        kept++;
      });
      let need = 32 - kept;
      for (const w of idx.slice(nCur)) { if (need <= 0) break; if (!opt[w]) { opt[w] = 'add'; optDepth[w] = depth; need--; } }
      for (const w of idx.slice(0, nCur)) { if (need <= 0) break; if (!opt[w]) { opt[w] = 'add'; optDepth[w] = depth; need--; } }
      const current = idx.map((_, i) => cell(i, curSet.has(i) ? 'cur' : null, curSet.has(i) ? 'Week of ' + wk(i) + ' · ' + depth + '% off (current)' : 'Week of ' + wk(i) + ' · no promo'));
      const optimised = idx.map((_, i) => cell(i, opt[i], opt[i] ? 'Week of ' + wk(i) + ' · ' + optDepth[i] + '% off · ' + word[opt[i]] : (curSet.has(i) ? 'Week of ' + wk(i) + ' · promo removed' : 'Week of ' + wk(i) + ' · no promo')));
      return { id, brand, current, optimised, wkCur: nCur, wkNew: 32, showCur: view !== 'optimised', showOpt: view !== 'current' };
    });
    const data = { p1: [160, 181, 820, 1029, 170], p2: [175, 118, 760, 1320, 405], p3: [150, 144, 900, 1045, 95], p4: [190, 179, 1050, 526, -380], p5: [130, 97, 640, 708, 60], p6: [105, 89, 520, 546, 25], p7: [40, 43, 260, 419, 115], p8: [30, 32, 180, 234, 40], p9: [28, 33, 150, 212, 45], p10: [85, 83, 340, 391, 35], tot: [1093, 999, 5620, 6431, 610] };
    const r = {};
    Object.keys(data).forEach((k) => { const [tc, tn, ic, inn, pr] = data[k]; r[k] = { trade: m(tc) + ' → ' + m(tn), ints: m(ic) + ' → ' + m(inn), d: m(inn - ic, true), pr: m(pr, true) }; });
    const btn = 'height:34px;padding:0 14px;border:none;border-radius:7px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;';
    const on = btn + 'background:#2E2EC9;color:#FFFFFF';
    const off = btn + 'background:transparent;color:#14172B';
    const offW = btn + 'background:#FFFFFF;color:#14172B';
    const titles = { compare: 'Current vs optimised, by week', current: 'Current plan (2026 calendar rolled forward)', optimised: 'Optimised plan, coloured by recommendation' };
    return {
      months, rows, r,
      localOn: !usd, usdOn: usd, localStyle: usd ? offW : on, usdStyle: usd ? on : offW,
      pickLocal: () => this.setState({ currency: 'local' }), pickUsd: () => this.setState({ currency: 'usd' }),
      v: {
        title: titles[view],
        compareOn: view === 'compare', currentOn: view === 'current', optOn: view === 'optimised',
        compareStyle: view === 'compare' ? on : off, currentStyle: view === 'current' ? on : off, optStyle: view === 'optimised' ? on : off,
        pickCompare: () => this.setState({ view: 'compare' }), pickCurrent: () => this.setState({ view: 'current' }), pickOpt: () => this.setState({ view: 'optimised' })
      }
    };
  }
}

TPO.mount(Page);
