/*
 * TPO Lite view runtime.
 *
 * A tiny, dependency-free reactive template layer. A page declares its markup in
 * <template id="view"> and a Component class with `state` and `renderVals()`.
 *
 * Template syntax
 *   {{path.to.value}}                  text or attribute hole (dotted lookup only)
 *   <template data-for="list" data-as="item">…</template>   repeat
 *   <template data-if="flag">…</template>                    conditional
 *   data-on-click="{{handler}}"        event handler (click / change / input)
 *
 * Attribute holes that resolve to `false`/`null` are removed (aria-* become "false"),
 * `true` sets a boolean attribute. On every setState the template is rebuilt and
 * morphed into the live DOM, so focus and form state survive re-renders.
 */
(function (global) {
  'use strict';

  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var WHOLE = /^\{\{\s*([^}]+?)\s*\}\}$/;
  var EVENTS = ['click', 'change', 'input'];

  function lookup(expr, scope) {
    if (expr === 'true') return true;
    if (expr === 'false') return false;
    if (expr === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
    var v = scope;
    var keys = expr.split('.');
    for (var i = 0; i < keys.length; i++) {
      if (v == null) return undefined;
      v = v[keys[i]];
    }
    return v;
  }

  function interpolate(str, scope) {
    return str.replace(HOLE, function (_, expr) {
      var v = lookup(expr, scope);
      return v == null ? '' : String(v);
    });
  }

  function holeOf(value) {
    var m = WHOLE.exec(value);
    return m ? m[1] : null;
  }

  function buildChildren(parent, scope, out) {
    var kids = parent.childNodes;
    for (var i = 0; i < kids.length; i++) build(kids[i], scope, out);
    return out;
  }

  function build(node, scope, out) {
    if (node.nodeType === 3) {
      out.push(document.createTextNode(node.data.indexOf('{{') === -1 ? node.data : interpolate(node.data, scope)));
      return;
    }
    if (node.nodeType !== 1) return;

    if (node.localName === 'template' && node.hasAttribute('data-for')) {
      var list = lookup(node.getAttribute('data-for'), scope) || [];
      var as = node.getAttribute('data-as') || 'item';
      for (var i = 0; i < list.length; i++) {
        var child = Object.create(scope);
        child[as] = list[i];
        buildChildren(node.content, child, out);
      }
      return;
    }
    if (node.localName === 'template' && node.hasAttribute('data-if')) {
      if (lookup(node.getAttribute('data-if'), scope)) buildChildren(node.content, scope, out);
      return;
    }

    var el = document.createElementNS(node.namespaceURI, node.localName);
    var attrs = node.attributes;
    for (var a = 0; a < attrs.length; a++) {
      var name = attrs[a].name;
      var value = attrs[a].value;
      if (name.indexOf('data-on-') === 0) {
        var fn = lookup(holeOf(value) || value, scope);
        if (typeof fn === 'function') (el._on || (el._on = {}))[name.slice(8)] = fn;
        continue;
      }
      var expr = holeOf(value);
      if (expr !== null) {
        var v = lookup(expr, scope);
        if (name === 'value') el._value = v == null ? '' : String(v);
        if (v === false || v == null) {
          if (name.indexOf('aria-') === 0) el.setAttribute(name, 'false');
          continue;
        }
        el.setAttribute(name, v === true ? (name.indexOf('aria-') === 0 ? 'true' : '') : String(v));
      } else {
        el.setAttribute(name, value.indexOf('{{') === -1 ? value : interpolate(value, scope));
      }
    }
    var kids = buildChildren(node.localName === 'template' ? node.content : node, scope, []);
    for (var k = 0; k < kids.length; k++) el.appendChild(kids[k]);
    if (el._value !== undefined && 'value' in el) el.value = el._value;
    out.push(el);
  }

  function morph(from, to) {
    if (from.nodeType !== to.nodeType || from.nodeName !== to.nodeName) {
      from.parentNode.replaceChild(to, from);
      return;
    }
    if (from.nodeType === 3) {
      if (from.data !== to.data) from.data = to.data;
      return;
    }
    var i, name;
    for (i = from.attributes.length - 1; i >= 0; i--) {
      name = from.attributes[i].name;
      if (!to.hasAttribute(name)) from.removeAttribute(name);
    }
    for (i = 0; i < to.attributes.length; i++) {
      name = to.attributes[i].name;
      if (from.getAttribute(name) !== to.attributes[i].value) from.setAttribute(name, to.attributes[i].value);
    }
    from._on = to._on;
    morphChildren(from, Array.prototype.slice.call(to.childNodes));
    if (to._value !== undefined && from.value !== to._value) from.value = to._value;
  }

  function morphChildren(parent, next) {
    var prev = Array.prototype.slice.call(parent.childNodes);
    for (var i = 0; i < next.length; i++) {
      if (i < prev.length) morph(prev[i], next[i]);
      else parent.appendChild(next[i]);
    }
    for (var j = next.length; j < prev.length; j++) parent.removeChild(prev[j]);
  }

  function Component() {
    this.props = {};
  }
  Component.prototype.renderVals = function () { return {}; };
  Component.prototype.setState = function (patch) {
    this.state = Object.assign({}, this.state, patch);
    if (this._schedule) this._schedule();
  };

  /**
   * Mount a Component class onto a target, rendering <template id="view">.
   * Returns the component instance.
   */
  function mount(ComponentClass, options) {
    options = options || {};
    var template = options.template || document.getElementById('view');
    var target = options.target || document.getElementById('view-root');
    if (!template || !target) throw new Error('TPO.mount: missing #view template or #view-root target');

    var inst = new ComponentClass();
    var pending = false;
    function render() {
      pending = false;
      var nodes = buildChildren(template.content, inst.renderVals() || {}, []);
      morphChildren(target, nodes);
    }
    inst._schedule = function () {
      if (pending) return;
      pending = true;
      Promise.resolve().then(render);
    };

    EVENTS.forEach(function (type) {
      target.addEventListener(type, function (ev) {
        for (var n = ev.target; n && n !== target; n = n.parentNode) {
          if (n._on && n._on[type]) {
            n._on[type].call(inst, ev);
            return;
          }
        }
      });
    });

    render();
    target.setAttribute('data-ready', '');
    return inst;
  }

  global.TPO = global.TPO || {};
  global.TPO.Component = Component;
  global.TPO.mount = mount;
  global.TPO._internals = { lookup: lookup, interpolate: interpolate };
})(window);
