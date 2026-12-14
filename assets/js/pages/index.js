/* Sign in — view logic. Markup: index.html (template#view). */
const REGION_KEY = 'tpo.region';
const savedRegion = () => { try { return localStorage.getItem(REGION_KEY) || 'APAC'; } catch (e) { return 'APAC'; } };

class Page extends TPO.Component {
  state = { region: savedRegion() };
  pick(region) {
    try { localStorage.setItem(REGION_KEY, region); } catch (e) { /* storage unavailable */ }
    this.setState({ region });
  }
  renderVals() {
    const r = this.state.region;
    const card = (on) => 'text-align:left;display:flex;flex-direction:column;gap:6px;padding:14px;border-radius:12px;cursor:pointer;font:inherit;color:#14172B;min-height:96px;background:' + (on ? '#EEF0FF' : '#FFFFFF') + ';border:' + (on ? '2px solid #2E2EC9' : '1px solid #CDD0DD');
    const dot = (on) => 'width:16px;height:16px;border-radius:50%;box-sizing:border-box;' + (on ? 'border:5px solid #2E2EC9;background:#FFFFFF' : 'border:2px solid #B9BDCC');
    return {
      apacOn: r === 'APAC', latamOn: r === 'LATAM',
      apacStyle: card(r === 'APAC'), latamStyle: card(r === 'LATAM'),
      apacDot: dot(r === 'APAC'), latamDot: dot(r === 'LATAM'),
      pickApac: () => this.pick('APAC'),
      pickLatam: () => this.pick('LATAM'),
      cta: 'Sign in to ' + r
    };
  }
}

TPO.mount(Page);
