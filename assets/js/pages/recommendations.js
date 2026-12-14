/* Recommendations · Summary — view logic. Markup: recommendations.html (template#view). */
class Page extends TPO.Component {
  state = { currency: 'local' };
  renderVals() {
    const usd = this.state.currency === 'usd';
    const sym = usd ? '$' : 'RM ';
    const m = (k, signed) => {
      const v = (usd ? k / 4.4 : k);
      const a = Math.abs(v);
      const sign = signed ? (v < 0 ? '−' : '+') : (v < 0 ? '−' : '');
      let s;
      if (a >= 1000) s = (a / 1000).toFixed(2) + 'M';
      else if (a >= 10) s = Math.round(a) + 'K';
      else s = a.toFixed(1) + 'K';
      return sign + sym + s;
    };
    const ppgData = [
      ['PPG2', 'Listerine', 560, -57], ['PPG1', 'Listerine', 209, 21], ['PPG7', 'Listerine', 159, 3],
      ['PPG3', 'Listerine', 145, -6], ['PPG5', 'Listerine', 68, -33], ['PPG9', 'Listerine', 62, 5],
      ['PPG8', 'Listerine', 54, 2], ['PPG10', 'Neutrogena', 51, -2], ['PPG6', 'Listerine', 26, -16],
      ['PPG4', 'Listerine', -524, -11]
    ];
    const bar = (v, max, side, color) => {
      const show = side === 'pos' ? v > 0 : v < 0;
      const w = show ? Math.max(2, Math.abs(v) / max * 100) : 0;
      return 'height:100%;width:' + w.toFixed(1) + '%;background:' + color + ';border-radius:' + (side === 'pos' ? '0 3px 3px 0' : '3px 0 0 3px');
    };
    const ppgs = ppgData.map(([id, brand, ints, trade]) => ({
      id, brand,
      intsPos: bar(ints, 560, 'pos', '#1F7A55'),
      intsNeg: bar(ints, 560, 'neg', '#C2452F'),
      tradePos: bar(trade, 60, 'pos', '#A9B4E6'),
      tradeNeg: bar(trade, 60, 'neg', '#A9B4E6'),
      intsText: m(ints, true),
      intsTextStyle: 'text-align:right;font-weight:600;color:' + (ints < 0 ? '#A33B2B' : '#1F7A55'),
      tradeText: m(trade, true)
    }));
    const btn = 'height:34px;padding:0 14px;border:none;border-radius:7px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;';
    const on = btn + 'background:#2E2EC9;color:#FFFFFF';
    const off = btn + 'background:#FFFFFF;color:#14172B';
    return {
      localOn: !usd, usdOn: usd,
      localStyle: usd ? off : on, usdStyle: usd ? on : off,
      pickLocal: () => this.setState({ currency: 'local' }),
      pickUsd: () => this.setState({ currency: 'usd' }),
      h: {
        intsNew: m(6431), intsCur: m(5620), intsDelta: m(811, true),
        tradeNew: m(999), tradeCur: m(1093), tradeDelta: m(-94, true),
        profitNew: m(4320), profitCur: m(3710),
        gross: m(2181), axis0: m(5000), axis1: m(6000), axis2: m(7000), axis3: m(8000)
      },
      w: { cur: m(5620), deep: m(1236, true), add: m(700, true), shallow: m(229, true), dur: m(12, true), move: m(4, true), del: m(-1370, true), opt: m(6431) },
      g: { deep: m(1236, true), add: m(700, true), addLead: m(252, true), shallow: m(229, true), dur: m(12, true), move: m(4, true), del: m(-1370, true), delTrade: m(139), net: m(811, true) },
      t: { ppg1: m(21, true), ppg2: m(-57, true), ppg2Ints: m(560, true), ppg4: m(524) },
      ppgs
    };
  }
}

TPO.mount(Page);
