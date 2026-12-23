/* Entrega as imagens a partir de um pacote só: o jogo abre com um arquivo e sem internet. */
(function () {
  var pack = null, urls = Object.create(null), re = /^(?:.*\/)?imagens\/([^?#]+)/;
  function url(v) {
    var m = pack && re.exec(v); if (!m) return v;
    var k = decodeURIComponent(m[1]); if (urls[k]) return urls[k];
    var d = pack[k]; if (d == null) return v;
    var ext = k.split('.').pop(), body = d;
    if (ext !== 'svg' && ext !== 'json') { var s = atob(d); body = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) body[i] = s.charCodeAt(i); }
    return urls[k] = URL.createObjectURL(new Blob([body], { type: { svg: 'image/svg+xml', png: 'image/png', webp: 'image/webp', json: 'application/json' }[ext] }));
  }
  var P = HTMLImageElement.prototype, src = Object.getOwnPropertyDescriptor(P, 'src');
  Object.defineProperty(P, 'src', { configurable: true, enumerable: true, get: src.get, set: function (v) { src.set.call(this, url(String(v))); } });
  var fix = function (h) { return typeof h === 'string' && h.indexOf('imagens/') >= 0 ? h.replace(/imagens\/[^"'()<>\s\\]+\.(?:svg|png|webp)/g, url) : h; };
  var inner = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
  Object.defineProperty(Element.prototype, 'innerHTML', { configurable: true, enumerable: true, get: inner.get, set: function (h) { inner.set.call(this, fix(h)); } });
  var ins = Element.prototype.insertAdjacentHTML; Element.prototype.insertAdjacentHTML = function (w, h) { return ins.call(this, w, fix(h)); };
  var set = Element.prototype.setAttribute; Element.prototype.setAttribute = function (n, v) { return set.call(this, n, n === 'src' || n === 'href' ? url(String(v)) : v); };
  function go(p) {
    pack = p;
    document.querySelectorAll('style').forEach(function (s) { if (s.textContent.indexOf('imagens/') >= 0) s.textContent = fix(s.textContent); });
    window.__neonStart();
  }
  function fail(e) { window.__neonBoot ? window.__neonBoot.fail(e) : console.error(e); }
  var parts = window.__neonPack;
  if (typeof parts[0] === 'object') { try { go(Object.assign.apply(null, [{}].concat(parts))); } catch (e) { fail(e); } return; }
  Promise.all(parts.map(function (f) { return fetch(f).then(function (r) { if (!r.ok) throw Error('Imagens não carregaram: ' + r.status); return r.json(); }); }))
    .then(function (a) { go(Object.assign.apply(null, [{}].concat(a))); }).catch(fail);
})();
