/* Post Event Analysis · Performance — view logic. Markup: pea-performance.html (template#view). */
class Page extends TPO.Component {
  state = { market: 'All markets', currency: 'usd' };
  renderVals() {
    let s = 11;
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    const weeks = [];
    const pts = [];
    for (let i = 0; i < 52; i++) {
      const promo = rnd() < 0.55;
      const base = 370 + Math.round(rnd() * 50);
      const incr = promo ? 650 + Math.round(rnd() * 500) : 0;
      const price = promo ? 14 + rnd() * 3 : 26 + rnd() * 1.2;
      weeks.push({
        baseStyle: 'height:' + (base / 1600 * 100).toFixed(1) + '%;background:#3B3F55',
        incrStyle: 'height:' + (incr / 1600 * 100).toFixed(1) + '%;background:#22A39A;border-radius:2px 2px 0 0'
      });
      const x = ((i + 0.5) / 52 * 100).toFixed(2);
      const y = (100 - (price - 10) / 20 * 100).toFixed(2);
      pts.push(x + ',' + y);
    }
    const fx = { 'Malaysia': ['MYR', 'RM', 4.4], 'Thailand': ['THB', '฿', 33], 'Philippines': ['PHP', '₱', 57], 'Japan': ['JPY', '¥', 150], 'India': ['INR', '₹', 85] };
    const market = this.state.market;
    const cur = fx[market];
    const local = this.state.currency === 'local' && !!cur;
    const sym = local ? cur[1] : '$';
    const rate = local ? cur[2] : 1;
    const money = (usd) => {
      const v = usd * rate;
      if (v >= 1e9) return sym + (v / 1e9).toFixed(2) + 'B';
      if (v >= 1e6) return sym + (v / 1e6).toFixed(v >= 1e8 ? 0 : (v >= 1e7 ? 1 : 2)) + 'M';
      if (v >= 1e4) return sym + (v / 1e3).toFixed(1) + 'K';
      return sym + Math.round(v).toLocaleString('en-US');
    };
    const base = 'height:34px;padding:0 14px;border:none;border-radius:7px;font:inherit;font-size:14px;font-weight:600;';
    const on = base + 'background:#2E2EC9;color:#FFFFFF;cursor:pointer';
    const off = base + 'background:#FFFFFF;color:#14172B;cursor:pointer';
    const dis = base + 'background:#FFFFFF;color:#8A8FA8;cursor:not-allowed';
    const pickMarket = (e) => {
      const m = e.target.value;
      this.setState({ market: m, currency: fx[m] ? this.state.currency : 'usd' });
    };
    return {
      weeks, aspPoints: pts.join(' '),
      market, pickMarket,
      usdPressed: !local, localPressed: local,
      usdStyle: local ? off : on,
      localStyle: !cur ? dis : (local ? on : off),
      localDisabled: !cur,
      localLabel: cur ? 'Local (' + cur[0] + ')' : 'Local currency',
      localTitle: cur ? 'Show values in ' + cur[0] : 'Select a market to use its currency',
      pickUsd: () => this.setState({ currency: 'usd' }),
      pickLocal: () => { if (cur) this.setState({ currency: 'local' }); },
      kpi: { ints: money(1730000), profit: money(1140000), invest: money(192800) },
      spend: { r1: money(8200), r2: money(7500), r3: money(21300), r4: money(15900), r5: money(4100), r6: money(18600) },
      asp: { t30: money(30), t25: money(25), t20: money(20), t15: money(15), t10: money(10) }
    };
  }
}

TPO.mount(Page);
