/* Recommendations · Event detail — view logic. Markup: rec-events.html (template#view). */
class Page extends TPO.Component {
  state = { currency: 'local', filter: 'all', sel: 'E-1042' };
  renderVals() {
    const usd = this.state.currency === 'usd';
    const sym = usd ? '$' : 'RM ';
    const m = (k, signed) => {
      if (k === null) return '—';
      const v = usd ? k / 4.4 : k;
      const a = Math.abs(v);
      const sign = signed ? (v < 0 ? '−' : v > 0 ? '+' : '') : '';
      return sign + sym + (a < 10 ? a.toFixed(1) : Math.round(a)) + 'K';
    };
    const C = { deep: ['Deeper discount', '#2E2EC9'], add: ['New promo week', '#1F7A55'], shallow: ['Shallower discount', '#F28C3C'], dur: ['Longer duration', '#7A5BC7'], move: ['Retimed', '#22A39A'], del: ['Removed', '#8A8FA8'] };
    const E = [
      { id: 'E-1042', ppg: 'PPG1', k: 'deep', sc: '05 Jul 27', sn: '19 Jul 27', dc: 31, dn: 40, uc: 14, un: 26, tc: 18, tn: 29, ic: 96, inn: 158, rc: 6.0, rn: 8.9, mc: 24, mn: 26, why: 'Deeper and longer: 40% off for 26 days earns 8.9x, well above the 31% event it replaces, and the move lands after the mid-year sale clutter.' },
      { id: 'E-1057', ppg: 'PPG2', k: 'add', sc: null, sn: '06 Sep 27', dc: null, dn: 40, uc: null, un: 14, tc: null, tn: 9, ic: null, inn: 84, rc: null, rn: 10.4, mc: null, mn: 25, why: 'A gap week with high baseline. A new 40% event clears the 1x floor with room to spare and is funded by removals elsewhere.' },
      { id: 'E-1061', ppg: 'PPG2', k: 'shallow', sc: '13 Sep 27', sn: '27 Sep 27', dc: 49, dn: 44, uc: 14, un: 23, tc: 31, tn: 25, ic: 112, inn: 153, rc: 4.8, rn: 9.1, mc: 21, mn: 24, why: 'At 49% the extra depth bought little extra volume. 44% for longer keeps most of the uplift and spends less.' },
      { id: 'E-1073', ppg: 'PPG3', k: 'del', sc: '04 Oct 27', sn: null, dc: 37, dn: null, uc: 14, un: null, tc: 9, tn: null, ic: 46, inn: 0, rc: 2.1, rn: null, mc: 23, mn: null, why: 'Low return (2.1x) and it overlaps a stronger PPG3 event two weeks later. Removing it frees trade for higher-return weeks.' },
      { id: 'E-1088', ppg: 'PPG4', k: 'shallow', sc: '01 Nov 27', sn: '01 Nov 27', dc: 40, dn: 25, uc: 14, un: 12, tc: 22, tn: 23, ic: 88, inn: 73, rc: 4.6, rn: 3.2, mc: 23, mn: 21, why: 'Depth cut from 40% to 25% to bring PPG4 inside its offer limits.', flag: 'Profit trade-off: this change lowers both iNTS and KC ROI. Review before sign-off.' },
      { id: 'E-1090', ppg: 'PPG4', k: 'move', sc: '15 Nov 27', sn: '29 Nov 27', dc: 25, dn: 25, uc: 14, un: 14, tc: 6, tn: 6, ic: 30, inn: 33, rc: 4.1, rn: 4.4, mc: 22, mn: 22, why: 'Moved two weeks later so it no longer clashes with E-1088 and sits closer to the year-end peak.' },
      { id: 'E-1102', ppg: 'PPG7', k: 'dur', sc: '22 Nov 27', sn: '22 Nov 27', dc: 20, dn: 20, uc: 14, un: 28, tc: 2, tn: 3, ic: 14, inn: 25, rc: 7.1, rn: 8.0, mc: 27, mn: 28, why: 'Same depth, run twice as long: uplift holds into week three, so the extra days pay back.' },
      { id: 'E-1115', ppg: 'PPG9', k: 'add', sc: null, sn: '06 Dec 27', dc: null, dn: 25, uc: null, un: 14, tc: null, tn: 0.4, ic: null, inn: 5, rc: null, rn: 9.6, mc: null, mn: 27, why: 'PPG9 was promoted only 9 weeks a year. A small new event adds volume at low cost.' },
      { id: 'E-1121', ppg: 'PPG5', k: 'deep', sc: '03 Jan 28', sn: '17 Jan 28', dc: 30, dn: 35, uc: 14, un: 26, tc: 10, tn: 12, ic: 45, inn: 69, rc: 5.8, rn: 8.2, mc: 24, mn: 25, why: 'Post-holiday restock window: 35% off for longer lifts iNTS by more than half for a small spend increase.' },
      { id: 'E-1134', ppg: 'PPG10', k: 'deep', sc: '07 Feb 28', sn: '07 Feb 28', dc: 31, dn: 35, uc: 14, un: 21, tc: 7, tn: 7.3, ic: 38, inn: 53, rc: 6.0, rn: 7.7, mc: 24, mn: 25, why: 'Neutrogena responds well to depth in this period; 35% stays inside the offer limit.' },
      { id: 'E-1149', ppg: 'PPG6', k: 'del', sc: '06 Mar 28', sn: null, dc: 40, dn: null, uc: 14, un: null, tc: 4, tn: null, ic: 8, inn: 0, rc: 1.9, rn: null, mc: 25, mn: null, why: 'Return below 2x at 40% off. The trade is better used on PPG6’s deeper January event.' },
      { id: 'E-1163', ppg: 'PPG8', k: 'add', sc: null, sn: '03 Apr 28', dc: null, dn: 20, uc: null, un: 14, tc: null, tn: 0.2, ic: null, inn: 4, rc: null, rn: 8.8, mc: null, mn: 27, why: 'Fills a long gap in the PPG8 calendar at a shallow depth.' }
    ];
    const f = this.state.filter;
    const list = E.filter((e) => f === 'all' || e.k === f);
    const pct = (v) => v === null ? '—' : v + '%';
    const x = (v) => v === null ? '—' : v.toFixed(1) + 'x';
    const rows = list.map((e) => {
      const on = e.id === this.state.sel;
      const d = (e.inn || 0) - (e.ic || 0);
      return {
        id: e.id, ppg: e.ppg, action: C[e.k][0], on,
        dot: 'width:10px;height:10px;border-radius:2px;flex:none;background:' + C[e.k][1],
        start: e.sc && e.sn && e.sc !== e.sn ? e.sc + ' → ' + e.sn : (e.sn || e.sc),
        depth: pct(e.dc) + ' → ' + pct(e.dn),
        ints: m(d, true), intsStyle: 'font-weight:600;color:' + (d < 0 ? '#A33B2B' : '#1F7A55'),
        roi: x(e.rc) + ' → ' + x(e.rn),
        rowStyle: on ? 'background:#EEF0FF' : '',
        pick: () => this.setState({ sel: e.id })
      };
    });
    const e = E.find((v) => v.id === this.state.sel) || E[0];
    const base = 420;
    const cPeak = e.ic ? 380 + e.ic * 3 : 0;
    const oPeak = e.inn ? 380 + e.inn * 3 : 0;
    const shape = [0, 0, 1, 0.8, 0.15, 0];
    const lbl = ['−2 wk', '−1 wk', 'Wk 1', 'Wk 2', 'Wk 3', '+1 wk'];
    const mx = 1400;
    const pctH = (v) => (v / mx * 100).toFixed(1) + '%';
    const weeks = shape.map((s, i) => {
      const cI = e.k === 'add' ? 0 : cPeak * s;
      const oI = e.k === 'del' ? 0 : oPeak * (e.k === 'dur' && i === 4 ? 0.7 : s);
      return {
        label: lbl[i],
        cBase: 'height:' + pctH(base) + ';background:#3B3F55',
        cIncr: 'height:' + pctH(cI) + ';background:#A9B4E6;border-radius:2px 2px 0 0',
        oBase: 'height:' + pctH(base) + ';background:#3B3F55',
        oIncr: 'height:' + pctH(oI) + ';background:#2E2EC9;border-radius:2px 2px 0 0'
      };
    });
    const brand = e.ppg === 'PPG10' ? 'Neutrogena' : 'Listerine';
    const chipsDef = [['all', 'All'], ['deep', 'Deeper'], ['add', 'New'], ['shallow', 'Shallower'], ['dur', 'Duration'], ['move', 'Retimed'], ['del', 'Removed']];
    const chips = chipsDef.map(([k, label]) => ({
      label, on: f === k, pick: () => this.setState({ filter: k }),
      style: 'height:36px;padding:0 14px;border-radius:999px;font:inherit;font-size:13px;font-weight:600;cursor:pointer;' + (f === k ? 'background:#2E2EC9;color:#FFFFFF;border:1px solid #2E2EC9' : 'background:#FFFFFF;color:#14172B;border:1px solid #CDD0DD')
    }));
    const btn = 'height:34px;padding:0 14px;border:none;border-radius:7px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;';
    const on = btn + 'background:#2E2EC9;color:#FFFFFF';
    const off = btn + 'background:#FFFFFF;color:#14172B';
    return {
      chips, rows, count: list.length + ' of 12 sample events',
      d: {
        id: e.id, ppg: e.ppg, brand, action: C[e.k][0], why: e.why, flag: !!e.flag, flagText: e.flag || '',
        badge: 'flex:none;font-size:12px;font-weight:700;padding:6px 12px;border-radius:999px;color:#FFFFFF;background:' + C[e.k][1],
        startCur: e.sc || '—', startNew: e.sn || 'Removed',
        depthCur: pct(e.dc), depthNew: pct(e.dn),
        durCur: e.uc ? e.uc + ' days' : '—', durNew: e.un ? e.un + ' days' : '—',
        tradeCur: m(e.tc), tradeNew: m(e.tn), intsCur: m(e.ic), intsNew: m(e.k === 'del' ? null : e.inn),
        roiCur: x(e.rc), roiNew: x(e.rn), marCur: pct(e.mc), marNew: pct(e.mn),
        weeks
      },
      localOn: !usd, usdOn: usd, localStyle: usd ? off : on, usdStyle: usd ? on : off,
      pickLocal: () => this.setState({ currency: 'local' }), pickUsd: () => this.setState({ currency: 'usd' })
    };
  }
}

TPO.mount(Page);
