/* Recommendations · Plan breakdown — view logic. Markup: rec-breakdown.html (template#view). */
class Page extends TPO.Component {
  state = { currency: 'local', tab: 'deep' };
  renderVals() {
    const usd = this.state.currency === 'usd';
    const sym = usd ? '$' : 'RM ';
    const m = (k, signed) => {
      const v = usd ? k / 4.4 : k;
      const a = Math.abs(v);
      const sign = signed ? (v < 0 ? '−' : v > 0 ? '+' : '') : '';
      const s = a >= 1000 ? (a / 1000).toFixed(2) + 'M' : (a < 10 && a > 0 ? a.toFixed(1) : Math.round(a)) + 'K';
      return sign + sym + s;
    };
    const brand = (id) => id === 'PPG10' ? 'Neutrogena' : 'Listerine';
    const A = {
      deep: { name: 'Deeper discount', color: '#2E2EC9', events: 43, ints: 1236, trade: 130, share: '56.7%',
        desc: 'Raises the discount depth on existing events. In the optimiser output this is the price REDUCE action.',
        co: '72% of these events also changed length and 74% were retimed.',
        rows: [['PPG1', 9, '31% → 40%', '+12 days', '+1.5 wk', 494, 97], ['PPG2', 7, '39% → 44%', '+8 days', '+0.6 wk', 281, 5], ['PPG5', 8, '30% → 35%', '+12 days', '+1.6 wk', 190, 16], ['PPG6', 8, '30% → 35%', '+12 days', '+1.6 wk', 102, 10], ['PPG10', 6, '31% → 35%', '+11 days', '+0.9 wk', 90, 2], ['PPG3', 2, '22% → 35%', '—', '—', 53, -4], ['PPG4', 1, '20% → 25%', '+7 days', '—', 21, 4], ['PPG7', 1, '16% → 20%', '—', '+2.0 wk', 4, 0], ['PPG8', 1, '16% → 20%', '—', '+2.0 wk', 1, 0]] },
      add: { name: 'New promo weeks', color: '#1F7A55', events: 49, ints: 700, trade: 44, share: '32.1%',
        desc: 'Adds promotions in weeks that had none in the current plan.', co: '',
        rows: [['PPG2', 3, 'New', '—', '—', 252, 11], ['PPG7', 12, 'New', '—', '—', 129, 8], ['PPG3', 2, 'New', '—', '—', 115, 4], ['PPG9', 14, 'New', '—', '—', 67, 5], ['PPG8', 13, 'New', '—', '—', 48, 3], ['PPG1', 1, 'New', '—', '—', 38, 6], ['PPG4', 1, 'New', '—', '—', 18, 3], ['PPG5', 1, 'New', '—', '—', 16, 1], ['PPG10', 1, 'New', '—', '—', 9, 2], ['PPG6', 1, 'New', '—', '—', 8, 1]] },
      shallow: { name: 'Shallower discount', color: '#F28C3C', events: 86, ints: 229, trade: -130, share: '10.5%',
        desc: 'Lowers the discount depth on existing events, often paired with a longer run. In the optimiser output this is the price INCREASE action.',
        co: '41% of these events also changed length and 44% were retimed. Four PPGs lose iNTS here but free trade spend.',
        rows: [['PPG2', 7, '49% → 44%', '+9 days', '+1.0 wk', 284, -44], ['PPG3', 16, '37% → 35%', '+8 days', '+0.8 wk', 274, 7], ['PPG10', 11, '38% → 35%', '+5 days', '+0.8 wk', 31, -2], ['PPG7', 3, '21% → 20%', '+4 days', '−0.8 wk', 23, -5], ['PPG8', 2, '22% → 20%', '—', '−0.4 wk', 2, -1], ['PPG6', 10, '40% → 35%', '−6 days', '+0.4 wk', -19, -20], ['PPG5', 10, '40% → 35%', '−6 days', '+0.2 wk', -38, -37], ['PPG1', 10, '42% → 40%', '−6 days', '+0.2 wk', -70, -53], ['PPG4', 17, '40% → 25%', '−2 days', '+1.0 wk', -258, 25]] },
      dur: { name: 'Longer duration', color: '#7A5BC7', events: 3, ints: 12, trade: 1, share: '0.6%',
        desc: 'Changes how long an event runs, with depth and timing unchanged.', co: '',
        rows: [['PPG7', 1, '—', '+14 days', '—', 11, 1], ['PPG8', 1, '—', '+14 days', '—', 4, 0], ['PPG9', 1, '—', '−14 days', '—', -3, 0]] },
      move: { name: 'Retimed', color: '#22A39A', events: 3, ints: 4, trade: 0, share: '0.2%',
        desc: 'Moves an event to a different start week, with depth and length unchanged.', co: 'Many more events were retimed alongside another change; these 3 were moved with no other change.',
        rows: [['PPG4', 1, '—', '—', '+2.0 wk', 3, 0], ['PPG5', 1, '—', '—', '+1.0 wk', 1, 0], ['PPG6', 1, '—', '—', '+1.0 wk', 0, 0]] },
      del: { name: 'Removed promos', color: '#8A8FA8', events: 52, ints: -1370, trade: -139, share: '—',
        desc: 'Drops weaker events entirely. This gives up iNTS but frees the trade spend that funds the deeper and new promotions.', co: '',
        rows: [['PPG3', 7, 'Removed', '—', '—', -318, -13], ['PPG4', 7, 'Removed', '—', '—', -303, -43], ['PPG2', 5, 'Removed', '—', '—', -269, -29], ['PPG1', 7, 'Removed', '—', '—', -231, -29], ['PPG5', 7, 'Removed', '—', '—', -101, -13], ['PPG10', 8, 'Removed', '—', '—', -75, -4], ['PPG6', 8, 'Removed', '—', '—', -60, -7], ['PPG7', 2, 'Removed', '—', '—', -10, -1], ['PPG8', 1, 'Removed', '—', '—', -3, 0]] }
    };
    const order = ['deep', 'add', 'shallow', 'dur', 'move', 'del'];
    const cur = this.state.tab;
    const tabs = order.map((k) => {
      const a = A[k]; const on = k === cur;
      return {
        on, name: a.name, value: m(a.ints, true), sub: a.events + ' events · ' + (a.share === '—' ? 'frees ' + m(-a.trade) + ' trade' : a.share + ' of gain'),
        pick: () => this.setState({ tab: k }),
        dot: 'width:10px;height:10px;border-radius:2px;flex:none;background:' + a.color,
        valueStyle: 'font-size:20px;font-weight:700;color:' + (a.ints < 0 ? '#A33B2B' : '#14172B'),
        style: 'text-align:left;display:flex;flex-direction:column;gap:4px;padding:12px 14px;border-radius:12px;cursor:pointer;font:inherit;background:' + (on ? '#EEF0FF' : '#FFFFFF') + ';border:' + (on ? '2px solid #2E2EC9' : '1px solid #E3E5EE')
      };
    });
    const a = A[cur];
    const max = Math.max(...a.rows.map((r) => Math.abs(r[5])), 1);
    const sel = {
      name: a.name, desc: a.desc, events: a.events, ints: m(a.ints, true), trade: m(a.trade, true), share: a.share,
      intsStyle: 'font-size:20px;font-weight:700;color:' + (a.ints < 0 ? '#A33B2B' : '#1F7A55'),
      hasCo: !!a.co, co: a.co,
      rows: a.rows.map(([id, ev, depth, dur, time, ints, trade]) => ({
        id, brand: brand(id), ev, depth, dur, time, ints: m(ints, true), trade: m(trade, true),
        intsStyle: 'min-width:84px;text-align:right;font-weight:600;color:' + (ints < 0 ? '#A33B2B' : '#1F7A55'),
        pos: 'height:100%;border-radius:0 2px 2px 0;background:#1F7A55;width:' + (ints > 0 ? Math.max(2, ints / max * 100) : 0).toFixed(1) + '%',
        neg: 'height:100%;border-radius:2px 0 0 2px;background:#C2452F;width:' + (ints < 0 ? Math.max(2, -ints / max * 100) : 0).toFixed(1) + '%'
      }))
    };
    const fr = [['PPG9', 9], ['PPG8', 10], ['PPG7', 12], ['PPG2', 23], ['PPG3', 28], ['PPG1', 29], ['PPG5', 29], ['PPG10', 29], ['PPG4', 30], ['PPG6', 31]];
    const freq = fr.map(([id, c]) => ({ id, cur: c, delta: '+' + (32 - c),
      curBar: 'height:8px;border-radius:2px;background:#A9B4E6;width:' + (c / 52 * 100).toFixed(1) + '%',
      newBar: 'height:8px;border-radius:2px;background:#2E2EC9;width:' + (32 / 52 * 100).toFixed(1) + '%' }));
    const btn = 'height:34px;padding:0 14px;border:none;border-radius:7px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;';
    const on = btn + 'background:#2E2EC9;color:#FFFFFF';
    const off = btn + 'background:#FFFFFF;color:#14172B';
    return {
      tabs, sel, freq,
      localOn: !usd, usdOn: usd, localStyle: usd ? off : on, usdStyle: usd ? on : off,
      pickLocal: () => this.setState({ currency: 'local' }), pickUsd: () => this.setState({ currency: 'usd' })
    };
  }
}

TPO.mount(Page);
