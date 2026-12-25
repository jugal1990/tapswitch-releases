/* Christmas layer for tapswitch.fyi. Runs 25 Dec 2026 to 3 Jan 2027 (the visitor's date), else does nothing.
   Ideas, picked by data-on on the script tag: snow caps lights hat newyear (fireworks on 31 Dec and 1 Jan).
   TO REMOVE: delete the <script src="/assets/xmas.js"> line from the four pages, then delete this file.
   For the preview and tests only: window.XMAS = {on, now, force} and window.xmasSet(list, {fireworks:true}). */
(function () {
  try {
    var me = document.currentScript, cfg = window.XMAS || {};
    var today = function () { var d = cfg.now ? new Date(cfg.now) : new Date(); return d.getFullYear() * 1e4 + (d.getMonth() + 1) * 100 + d.getDate(); };
    var over = function () { var d = today(); return !cfg.force && (d < 20261225 || d > 20270103); };
    if (over()) return;

    var doc = document, root = doc.documentElement, body = doc.body, born = performance.now();
    var still = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : {};
    var want = {}, live = {}, raf = 0, last = 0, ears, themeEye, style, beat;
    var cv, ctx, dpr = 1, made = 0, W = 0, H = 0, night, flakes = [], sprites, ice, sy = window.scrollY, sy0 = sy, time = 0, quietAt = 0;
    var show = null, shown = false, due = 0, timer;
    var dark = function () { return root.getAttribute('data-theme') === 'dark'; };
    var all = function (sel) { return [].slice.call(doc.querySelectorAll(sel)); };
    var make = function (tag, cls, into) {
      var n = doc.createElement(tag); n.className = cls; n.setAttribute('aria-hidden', 'true');
      if (into) into.appendChild(n); return n;
    };
    var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };

    var CSS = '.xm-snow,.xm-sky{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none}.xm-snow{z-index:1;transition:opacity .8s}' +
      /* what carries words or a picture stands above the snow (2), still under the header (10) */
      '[data-xm]{z-index:2!important}[data-xm=u],[data-xm-r]{position:relative}[data-xm-r]{z-index:2}[data-xm-b]:before,[data-xm-a]:after{position:relative;z-index:2}' +
      '.xm-sky{z-index:-1;transition:opacity .8s}' + /* fireworks: above the page colour, behind all content */
      '.xm-quiet .xm-snow,.xm-quiet .xm-sky,.xm-quiet .xm-film{opacity:0}.xm-host{position:relative}' +
      /* caps: .xm-d is the day drift, .xm-n the night one */
      '.xm-cap{position:absolute;z-index:2;overflow:visible;pointer-events:none;transition:opacity .6s}.xm-n{display:none}' +
      '[data-theme=dark] .xm-n{display:inline}[data-theme=dark] .xm-d{display:none}[data-theme=dark] .xm-cap{filter:drop-shadow(0 2px 2px rgba(0,0,0,.5))}' +
      '.xm-n path{stroke:rgba(92,138,214,.34);stroke-width:.6}.xm-n stop{stop-color:#f2f6ff}.xm-n stop+stop{stop-color:#bccae8}' +
      '.motion .price.rv~.xm-cap{transition:opacity .52s var(--ease),transform .52s var(--ease)}.motion .price.rv:not(.in)~.xm-cap{opacity:0;transform:translateY(16px)}' +
      /* lights */
      '.xm-lights{position:absolute;left:0;right:0;top:100%;height:0;pointer-events:none;color:rgba(29,29,31,.34)}[data-theme=dark] .xm-lights{color:rgba(245,245,247,.3)}' +
      '.xm-lights svg{position:absolute;left:0;top:-1px;overflow:hidden}' +
      '.xm-lights i{position:absolute;width:6px;height:8px;margin-left:-3px;border-radius:50%/38% 38% 62% 62%;background:linear-gradient(165deg,#57d3a0 25%,#167f57)}' +
      '.xm-lights i.b{background:linear-gradient(165deg,#5b9cff 25%,#2b6bdb)}' +
      '.xm-lights i:before{content:"";position:absolute;left:1.5px;top:-2px;width:3px;height:3px;border-radius:1px;background:#6e6e73}' +
      '.xm-lights i:after{content:"";position:absolute;left:-7px;top:-6px;width:20px;height:20px;border-radius:50%;background:radial-gradient(closest-side,rgba(87,211,160,.8),rgba(87,211,160,0));opacity:.15;animation:xm-glow 3.6s steps(14) infinite;animation-delay:var(--d)}' + /* stepped: redrawn 11 times a second, not 60 */
      '.xm-lights i.b:after{background:radial-gradient(closest-side,rgba(91,156,255,.8),rgba(91,156,255,0))}' +
      '@keyframes xm-glow{35%{opacity:1}70%,100%{opacity:.15}}' +
      '@media (prefers-reduced-motion:reduce){.xm-lights i:after{animation:none;opacity:.45}}' +
      /* hat */
      '.brand .xm-hat{position:absolute;left:-7px;top:calc(50% - 25px);width:26px;height:20px;overflow:visible;pointer-events:none;transform:rotate(-17deg);filter:drop-shadow(0 1px 1px rgba(20,40,90,.3))}' +
      /* while a film plays, the lights leave the picture */
      '.xm-lights{transition:opacity .4s}' +
      '.xm-quiet .xm-lights{opacity:0;visibility:hidden;transition:opacity .4s,visibility 0s .4s}';

    /* ---------- one loop for snow, fireworks and growing caps; no layout reads and no filters in here ----------
       Snow moves slowly, so about 30 frames a second look the same and cost half. Fireworks get every frame. */
    function tick(ms) {
      raf = 0;
      if (still.matches && (cv || show)) { cancel(); render(); return; } /* reduced motion switched on while the page is open */
      if (!show && ms - last < 30) { raf = requestAnimationFrame(tick); return; }
      var dt = Math.min(.05, Math.max(0, ms - last) / 1000), busy = false; last = ms; time += dt;
      if (cv) {
        ctx.clearRect(0, 0, W, H);
        if (!(quietAt && ms - quietAt > 900)) { snow(dt); busy = true; }
      }
      if (show) { fireworks(dt); busy = true; }
      if (live.caps && live.caps.grow()) busy = true;
      if (busy && !doc.hidden) raf = requestAnimationFrame(tick);
    }
    function wake() { if (!raf && !doc.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } }
    function fit(el, g) { /* canvas pixels for this screen, at most 2 per css pixel; returns the css size */
      dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = el.clientWidth, h = el.clientHeight;
      el.width = w * dpr; el.height = h * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      return [w, h];
    }
    function blob(rgb, alpha, stops) { /* a soft round sprite, painted once */
      var s = doc.createElement('canvas'); s.width = s.height = 64;
      var g = s.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      stops.forEach(function (p) { r.addColorStop(p[0], 'rgba(' + rgb + ',' + alpha * p[1] + ')'); });
      g.fillStyle = r; g.fillRect(0, 0, 64, 64); return s;
    }

    /* ---------- snow: three depths; small flakes are slower and fainter, near ones are six-arm crystals ---------- */
    var ARMS = [[[.44, .34], [.72, .22]], [[.56, .42]], [[.66, .28]]], SIZES = [5.2, 6.4, 7.8]; /* side twigs: where, how long */
    function crystal(kind, r) {
      var s = doc.createElement('canvas'); s.width = s.height = Math.ceil((r + 1) * 2 * dpr);
      var g = s.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, s.width / 2, s.width / 2);
      g.strokeStyle = night ? 'rgba(255,255,255,.82)' : 'rgba(96,150,232,.72)'; g.lineWidth = .6 + r * .064; g.lineCap = 'round';
      g.beginPath();
      for (var i = 0; i < 6; i++) {
        g.moveTo(0, 0); g.lineTo(0, -r);
        ARMS[kind].forEach(function (a) {
          [-.866, .866].forEach(function (side) { g.moveTo(0, -r * a[0]); g.lineTo(r * a[1] * side, -r * (a[0] + a[1] / 2)); });
        });
        if (kind === 2) { g.moveTo(0, -r * .34); g.lineTo(r * .294, -r * .17); } /* a small hexagon heart */
        g.rotate(1.0472);
      }
      g.stroke(); return s;
    }
    function paint() {
      night = dark(); made = dpr;
      sprites = night /* night: soft white with a body. day: pale icy blue, wide soft edge, no hard core */
        ? [.5, .7, .85].map(function (a) { return blob('255,255,255', a, [[0, 1], [.58, .88], [1, 0]]); })
        : [['140,182,242', .46], ['136,180,244', .5], ['136,180,244', .55]].map(function (c) { return blob(c[0], c[1], [[0, 1], [.2, .84], [.45, .52], [.72, .18], [1, 0]]); });
      ice = ARMS.map(function (_, kind) { return SIZES.map(function (r) { return crystal(kind, r); }); });
    }
    function flake(y) {
      var k = Math.random(), d = k < .46 ? 0 : k < .83 ? 1 : 2;
      return { d: d, x: Math.random() * W, y: y, r: [1, 1.7, 2.9][d] + Math.random() * [.5, .8, 1.1][d],
        v: [15, 24, 34][d] * (.8 + Math.random() * .4), p: Math.random() * 6.3, w: .35 + Math.random() * .6, a: [4, 8, 13][d] * (.5 + Math.random()),
        kind: Math.random() * 3 | 0, size: Math.random() * 3 | 0, few: Math.random() < .3, turn: (Math.random() < .5 ? -1 : 1) * (.12 + Math.random() * .24) };
    }
    function size() {
      var box = fit(cv, ctx); W = box[0]; H = box[1];
      if (made !== dpr) paint();
      var n = Math.min(110, Math.round(14 + W * H / 13500));
      while (flakes.length < n) flakes.push(flake(Math.random() * H));
      flakes.length = n;
      wake();
    }
    function snow(dt) {
      var breeze = 8 * Math.sin(time * .11) + 5 * Math.sin(time * .043 + 2), moved = sy - sy0, hh = H + 20, ww = W + 20;
      sy0 = sy;
      flakes.forEach(function (f) {
        f.x = ((f.x + breeze * (.5 + f.d * .25) * dt + 10) % ww + ww) % ww - 10;
        f.y += f.v * dt - moved * [.05, .11, .18][f.d]; /* parallax: it does not stick to the glass */
        if (f.y > H + 10) { f.y -= hh; f.x = Math.random() * W; } else if (f.y < -10) f.y = (f.y + 10) % hh + hh - 10;
        var x = f.x + Math.sin(time * f.w + f.p) * f.a;
        if (f.d === 2 && (!night || f.few)) { /* by night only a few of the near ones are crystals */
          var sp = ice[f.kind][f.size], half = sp.width / dpr / 2, turn = f.p + time * f.turn, c = Math.cos(turn) * dpr, n = Math.sin(turn) * dpr;
          ctx.setTransform(c, n, -n, c, x * dpr, f.y * dpr); ctx.drawImage(sp, -half, -half, half * 2, half * 2); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          return;
        }
        var s = f.r * (night ? 2.7 : [5.6, 4.8, 4][f.d]);
        ctx.drawImage(sprites[f.d], x - s / 2, f.y - s / 2, s, s);
      });
    }

    /* ---------- New Year: five bursts in the brand green and blue, about 7 seconds, drawn behind the page ---------- */
    var WHEN = [0, .95, 1.9, 2.95, 3.95], LAG = [0, .065, .145, .245, .37], THICK = [3, 2.2, 1.45, .8], FADE = [1, .72, .46, .22];
    var WIDE = [[.075, .31], [.925, .25], [.37, .17], [.085, .68], [.915, .63]]; /* side margins and the room by the headline */
    var SLIM = [[.06, .215], [.94, .2], [.84, .665], [.5, .2], [.14, .67]]; /* phones: beside the headline, and by the next head */
    function burst(n) {
      return Array.apply(null, Array(90)).map(function (_, j) { /* an outer shell of 58 and a fuller heart of 32 */
        var an = j * (j < 58 ? 6.2832 / 58 : 6.2832 / 32) + n * .4 + (Math.random() - .5) * .18; /* never a perfect wheel */
        return { c: Math.cos(an), s: Math.sin(an), v: (j < 58 ? .76 : .28) + Math.random() * .4,
          len: .65 + Math.random() * .75, ph: Math.random() * 6.3, white: j % 8 === 3 };
      });
    }
    function sparks(g, list, x, y, R, t, glow, colour) { /* tapered trails, one stroke per step, then the heads */
      var spot = function (p, at) { var d = p.v * R * (1 - Math.exp(-2.6 * at)); return [x + p.c * d, y + p.s * d + 15 * at * at]; };
      var tail = Math.max(.14, Math.min(1, 1 - (t - .75) * 1.05)); /* long while it opens; drawn in late, so the end is points of light, not dashes */
      g.strokeStyle = g.fillStyle = colour;
      THICK.forEach(function (thick, i) {
        g.globalAlpha = glow * FADE[i]; g.lineWidth = thick; g.beginPath();
        list.forEach(function (p) {
          var a = spot(p, Math.max(0, t - LAG[i] * p.len * tail)), b = spot(p, Math.max(0, t - LAG[i + 1] * p.len * tail));
          g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]);
        });
        g.stroke();
      });
      g.globalAlpha = glow; g.beginPath();
      list.forEach(function (p) { /* near the end each head twinkles on its own */
        var a = spot(p, t), r = t > 1.05 ? .45 + 1.85 * Math.abs(Math.sin(p.ph + t * 9)) : 1.9;
        g.moveTo(a[0] + r, a[1]); g.arc(a[0], a[1], r, 0, 6.2832);
      });
      g.fill();
    }
    function fireworks(dt) {
      var g = show.ctx, w = show.w, h = show.h, R = Math.max(84, Math.min(140, Math.min(w, h) * .175)), t0 = show.t += dt;
      var cols = dark() ? ['#5b9cff', '#57d3a0', '#8dbbff', '#86e4bc'] : ['#2b6bdb', '#167f57', '#3f86f0', '#1f9c6c'];
      g.clearRect(0, 0, w, h); g.lineCap = 'round';
      (w < 900 ? SLIM : WIDE).forEach(function (spot, i) {
        var age = t0 - WHEN[i], x = spot[0] * w, y = Math.max(spot[1] * h, show.top + R * .86), colour = cols[i % 4]; /* clear of the header */
        if (age < 0) return;
        if (age < .6) { /* the rising trail */
          var up = 1 - age / .6, ry = y + up * up * h * .17;
          g.strokeStyle = g.fillStyle = colour;
          THICK.forEach(function (thick, s) { g.globalAlpha = .85 * FADE[s]; g.lineWidth = thick; g.beginPath(); g.moveTo(x, ry + s * (5 + up * 9)); g.lineTo(x, ry + (s + 1) * (5 + up * 9)); g.stroke(); });
          g.globalAlpha = .9; g.beginPath(); g.arc(x, ry, 2.1, 0, 6.2832); g.fill(); return;
        }
        var t = age - .6, k = t / 2;
        if (k >= 1) return;
        if (t < .4) { /* a short soft bloom, no flash of the page */
          var size = R * (.7 + t * 2.4);
          g.globalAlpha = (1 - t / .4) * (dark() ? .5 : .34); g.drawImage(show.bloom[i % 2], x - size / 2, y - size / 2, size, size);
        }
        var list = show.list[i] || (show.list[i] = burst(i)), glow = k < .45 ? 1 : 1 - Math.pow((k - .45) / .55, 1.5);
        if (!dark()) return sparks(g, list, x, y, R, t, glow, colour);
        sparks(g, list.filter(function (p) { return !p.white; }), x, y, R, t, glow, colour);
        sparks(g, list.filter(function (p) { return p.white; }), x, y, R, t, glow * .85, '#f2f6ff');
      });
      g.globalAlpha = 1;
      if (t0 > WHEN[4] + 2.6) endShow();
    }
    function startShow() {
      if (show || !live.newyear || still.matches) return;
      var el = make('canvas', 'xm-sky'), g = el.getContext && el.getContext('2d');
      if (!g) return;
      body.appendChild(el);
      var box = fit(el, g), bar = doc.querySelector('.bar');
      shown = true;
      show = { t: 0, el: el, ctx: g, w: box[0], h: box[1], list: [], top: bar ? bar.getBoundingClientRect().bottom : 0,
        bloom: (dark() ? ['91,156,255', '87,211,160'] : ['43,107,219', '22,127,87']).map(function (rgb) { return blob(rgb, .55, [[0, 1], [.45, .42], [1, 0]]); }) };
      wake();
    }
    function endShow() { if (show) { show.el.remove(); show = null; } }
    function cancel() { due = 0; clearTimeout(timer); endShow(); }
    function fire(force) {
      var nye = today() % 1e4 === 1231 || today() % 1e4 === 101;
      if (!live.newyear || still.matches || !(force || (nye && !shown))) return;
      cancel();
      if (force) return startShow(); /* the preview: at once */
      var go = function () { if (due) { due = 0; clearTimeout(timer); startShow(); } };
      due = 1;
      if (doc.querySelector('.hero h1.typing')) { /* let the headline finish typing first */
        doc.addEventListener('ts:typed', go, { once: true, signal: ears.signal }); timer = setTimeout(go, 9000);
      } else timer = setTimeout(go, Math.max(0, 3500 - (performance.now() - born)));
    }

    /* ---------- caps: a small drift resting on the top edge, drawn from a seed, grows over 20 s ---------- */
    function rnd(seed, i) { var v = Math.sin(seed * 91.7 + i * 47.3) * 43758.5453; return v - Math.floor(v); }
    function noise(seed, x) { var i = Math.floor(x), f = x - i; f = f * f * (3 - 2 * f); return rnd(seed, i) * (1 - f) + rnd(seed, i + 1) * f; }
    function curve(p) {
      for (var d = '', i = 1; i < p.length - 1; i++) d += 'Q' + p[i] + ' ' + [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2];
      return d + 'L' + p[p.length - 1];
    }
    function shape(c, g, deep, droop, sink) { /* the top and the underside of one drift, as matching points */
      var w = c.w, a = c.rl * .2, b = w - c.rr * .2, n = Math.max(16, Math.round((b - a) / 5)), top = [], under = [];
      for (var i = 0; i <= n; i++) {
        var x = a + (b - a) * i / n, y = 0, nx = 0, ny = -1, r = x < c.rl ? c.rl : x > w - c.rr ? c.rr : 0;
        if (r) { nx = (x < c.rl ? x - r : x - (w - r)) / r; ny = -Math.sqrt(1 - nx * nx); y = r + ny * r; } /* follow the corner */
        y += c.pad + sink;
        var end = clamp(Math.min(x - a, b - x) / (c.max * 2.4)); end = Math.sin(end * 1.5708);
        var grown = clamp(g * 1.7 - noise(c.seed + 9, x / 47) * .7);
        var mound = noise(c.seed, x / (14 + c.max * 2.8)); /* the drift: a few soft mounds with thin places between */
        var h = c.max * deep * end * grown * (.2 + 1.25 * mound * mound + .25 * (noise(c.seed + 3, x / 13) - .3));
        var low = droop * end * grown * (.9 + c.max * .5 * Math.max(0, noise(c.seed + 5, x / 10) - .55)); /* little lumps over the edge */
        top.push([x + nx * h, y + ny * h]); under.push([x - nx * low, y - ny * low]);
      }
      return { top: top, under: under };
    }
    function outline(s) {
      var one = function (p) { return [+p[0].toFixed(1), +p[1].toFixed(1)]; };
      var top = s.top.map(one), low = s.under.map(one).reverse();
      return 'M' + top[0] + curve(top) + 'L' + low[0] + curve(low) + 'Z';
    }
    /* by day: a soft blue-grey shade all round (six faint strokes add up to a blur, with no filter), white crest, icy underside */
    var SHADE = [13, 10.5, 8, 6, 4, 2], CREST = [[0, '#fff'], [.5, '#fdfeff'], [.76, '#e4eefd'], [1, '#bfd5f8']];
    function shaded(n, max, pad, sink) {
      var at = pad + sink;
      return '<g class="xm-d"><linearGradient id="xm-d' + n + '" gradientUnits="userSpaceOnUse" x1="0" y1="' + (at - max * 1.1) + '" x2="0" y2="' + (at + 3) + '">' +
        CREST.map(function (c) { return '<stop offset="' + c[0] + '" stop-color="' + c[1] + '"/>'; }).join('') + '</linearGradient>' +
        '<g fill="none" stroke="#4a6598" stroke-linejoin="round" transform="translate(0 1.6)">' +
        SHADE.map(function (w, i) { return '<path stroke-width="' + w + '" opacity="' + (.017 + i * .0052).toFixed(3) + '"/>'; }).join('') + '</g>' +
        '<path fill="url(#xm-d' + n + ')"/></g>';
    }
    function capsOn() {
      var caps = [], g = still.matches ? 1 : 0, step = -1, eye;
      function add(el, max, host, kind, sink) {
        var svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg'), n = caps.length;
        svg.setAttribute('class', 'xm-cap' + (kind ? ' ' + kind : '')); svg.setAttribute('aria-hidden', 'true');
        var pad = max * 1.6 + 2;
        svg.innerHTML = shaded(n, max, pad, sink || 0) + '<g class="xm-n"><defs><linearGradient id="xm-g' + n + '" x1="0" y1="0" x2="0" y2="1"><stop offset=".3"/><stop offset="1"/></linearGradient></defs><path fill="url(#xm-g' + n + ')"/></g>';
        host.classList.add('xm-host'); host.appendChild(svg);
        caps.push({ el: el, host: host, max: max, seed: n * 3 + 2, svg: svg, sink: sink || 0, pad: pad,
          day: [].slice.call(svg.querySelectorAll('.xm-d path')), night: svg.querySelector('.xm-n path') });
      }
      function place(el, host) { for (var x = 0, y = 0; el && el !== host; el = el.offsetParent) { x += el.offsetLeft; y += el.offsetTop; } return [x, y]; }
      function draw() { /* only the theme on show */
        var dim = dark();
        caps.forEach(function (c) {
          var d = c.w && g > .02 ? outline(dim ? shape(c, g, 1, 1, 0) : shape(c, g, 1.3, 1.45, c.sink)) : '';
          if (dim) c.night.setAttribute('d', d); else c.day.forEach(function (path) { path.setAttribute('d', d); });
        });
      }
      function measure() {
        caps.forEach(function (c) {
          var el = c.el, at = el === c.host ? [0, 0] : place(el, c.host), cs = getComputedStyle(el), box = el.matches('.price .r') && el.closest('.price');
          var rl = parseFloat(cs.borderTopLeftRadius) || 0, rr = parseFloat(cs.borderTopRightRadius) || 0;
          if (box) { /* the price half is rounded by its parent */
            var p = place(box, c.host), pr = parseFloat(getComputedStyle(box).borderTopLeftRadius) || 0;
            if (at[1] - p[1] < 2) { if (at[0] - p[0] < 2) rl = pr; if (at[0] + el.offsetWidth > p[0] + box.offsetWidth - 2) rr = pr; }
          }
          c.w = el.offsetWidth; c.rl = Math.min(rl, el.offsetHeight / 2, c.w / 2); c.rr = Math.min(rr, el.offsetHeight / 2, c.w / 2);
          c.svg.setAttribute('width', c.w); c.svg.setAttribute('height', c.pad + Math.max(c.rl, c.rr) + 6);
          c.svg.style.left = at[0] + 'px'; c.svg.style.top = at[1] - c.pad + 'px';
        });
        draw();
      }
      all('.btn-lg:not(.btn-plain)').forEach(function (b) { add(b, 7.5, b); });
      all('.vslot .frame').forEach(function (f) { add(f, 9, f.parentNode, 'xm-film', 3.5); }); /* by day it sits a little down on the picture */
      all('.price .r').forEach(function (r) { add(r, 10, r.parentNode.parentNode); });
      all('.cross').forEach(function (c) { add(c, 11, c); });
      measure();
      if (window.ResizeObserver) { eye = new ResizeObserver(measure); caps.forEach(function (c) { eye.observe(c.el); eye.observe(c.host); }); }
      return {
        redraw: draw,
        grow: function () {
          if (!caps.length || still.matches || g >= 1) return false;
          g = Math.max(g, clamp((performance.now() - born) / 2e4));
          if ((g * 240 | 0) !== step) { step = g * 240 | 0; draw(); }
          return g < 1;
        },
        stop: function () {
          if (eye) eye.disconnect();
          caps.forEach(function (c) { c.svg.remove(); c.host.classList.remove('xm-host'); });
        }
      };
    }

    /* ---------- lights: a thin wire and small bulbs under the sticky header ---------- */
    function lightsOn() {
      var bar = doc.querySelector('.bar'), eye, wide = 0;
      if (!bar) return { stop: function () {} };
      var box = make('div', 'xm-lights', bar);
      function draw() {
        var w = bar.clientWidth; if (w === wide) return; wide = w;
        var n = Math.ceil(w / (w < 600 ? 80 : 108)), span = w / n, d = 'M0 1', bulbs = '';
        for (var i = 0; i < n; i++) {
          d += 'Q' + (i + .5) * span + ' 9 ' + (i + 1) * span + ' 1';
          [.27, .73].forEach(function (u, k) {
            var j = i * 2 + k;
            bulbs += '<i class="' + (j % 2 ? 'b' : '') + '" style="left:' + (i + u) * span + 'px;top:' + (1 + 16 * u * (1 - u)) + 'px;--d:' + (j % 4 * .9 - 3.6) + 's"></i>';
          });
        }
        box.innerHTML = '<svg width="' + w + '" height="8"><path d="' + d + '" fill="none" stroke="currentColor"/></svg>' + bulbs;
      }
      draw();
      if (window.ResizeObserver) { eye = new ResizeObserver(draw); eye.observe(bar); }
      return { stop: function () { if (eye) eye.disconnect(); box.remove(); } };
    }

    /* ---------- hat: on the top corner of the header logo ---------- */
    function hatOn() {
      var brand = doc.querySelector('.brand');
      if (!brand) return { stop: function () {} };
      brand.classList.add('xm-host');
      brand.insertAdjacentHTML('beforeend', '<svg class="xm-hat" viewBox="0 0 26 20" aria-hidden="true">' +
        '<path fill="#d92f3a" d="M5 15.5C6 9 9.5 3.5 14.5 3.2C18.5 3.2 20.5 8 21.5 15.5Z"/>' +
        '<path fill="#b31f2c" d="M14.5 3.2C9.5 1.2 4.5 3.5 3 9.5C5.5 7.2 8.5 6.8 11 7.6Z"/>' +
        '<g fill="#fff" stroke="#b9c6de" stroke-width=".5"><circle cx="3.2" cy="10" r="2.7"/>' +
        '<path d="M4.5 14.2Q13 11.6 21.8 14.2Q24 15.3 23 17.3Q22.3 18.6 20.5 18.1Q13 16.2 5.8 18.1Q3.8 18.8 3 17.2Q2.2 15.2 4.5 14.2Z"/></g></svg>');
      var hat = brand.lastChild;
      return { stop: function () { hat.remove(); brand.classList.remove('xm-host'); } };
    }

    /* ---------- snow falls behind the words: raise text and pictures above the snow canvas, nothing moves ---------- */
    var WHOLE = '.mini,.cardm,.chipm,.pick,.shield,.zero,.frame,.cm-map,.btn,img,svg,video,canvas,input';
    var TEXT = 'h1,h2,h3,h4,p,a,button,summary,blockquote,figcaption,dt,dd,td,th,label';
    function liftOn() {
      var done = [], eye;
      function mark(el, name, v) { el.setAttribute(name, v); done.push([el, name]); }
      function raise(el, cs) {
        /* position:relative would move an absolute child that hangs from further up: then go inside instead */
        if (cs.position === 'static' && [].some.call(el.getElementsByTagName('*'), function (d) {
          if (getComputedStyle(d).position !== 'absolute') return false;
          for (var p = d.parentElement; p !== el; p = p.parentElement) if (getComputedStyle(p).position !== 'static') return false;
          return true;
        })) return false;
        if (!(cs.zIndex >= 2)) mark(el, 'data-xm', cs.position === 'static' ? 'u' : 'z');
        return true;
      }
      function walk(el) {
        if (el.matches('header,script,style,[data-xm],[class^="xm-"]')) return;
        var cs = getComputedStyle(el);
        var has = el.matches(WHOLE) || [].some.call(el.childNodes, function (n) { return n.nodeType === 3 && /\S/.test(n.nodeValue); }) ||
          (el.matches(TEXT) && /\S/.test(el.textContent)) || (cs.display === 'list-item' && cs.listStyleType !== 'none') ||
          /* a layer of its own would keep its children under the snow (.rv only does so while it fades in, see below) */
          (!el.classList.contains('rv') && (cs.opacity < 1 || cs.transform !== 'none' || cs.filter !== 'none' || cs.animationName !== 'none' || (cs.position !== 'static' && cs.zIndex !== 'auto')));
        if (has && raise(el, cs)) return;
        ['before', 'after'].forEach(function (w) { /* icons and counters are drawn by these */
          var c = getComputedStyle(el, '::' + w).content;
          if (c !== 'none' && c !== 'normal' && c !== '""') mark(el, 'data-xm-' + w[0], '');
        });
        [].forEach.call(el.children, walk);
      }
      function fading(e) { /* a block fading in makes a layer of its own for half a second: raise the whole block */
        var t = e.target;
        if (t.classList && t.classList.contains('rv')) t[e.type === 'transitionrun' ? 'setAttribute' : 'removeAttribute']('data-xm-r', '');
      }
      var FADES = ['transitionrun', 'transitionend', 'transitioncancel'];
      [].forEach.call(body.children, walk);
      /* a block still waiting to fade in is a layer of its own too: raised until its fade ends */
      all('.motion .rv:not(.in)').forEach(function (e) { mark(e, 'data-xm-r', ''); });
      FADES.forEach(function (n) { doc.addEventListener(n, fading, true); });
      eye = new MutationObserver(function (list) { /* words and dots the page adds later */
        list.forEach(function (m) {
          if (m.target.closest('header,[data-xm],[class^="xm-"]')) return;
          [].forEach.call(m.addedNodes, function (n) {
            if (n.nodeType === 1) walk(n); else if (n.nodeType === 3 && m.target !== body && /\S/.test(n.nodeValue)) walk(m.target);
          });
        });
      });
      eye.observe(body, { childList: true, subtree: true });
      return { stop: function () {
        eye.disconnect();
        FADES.forEach(function (n) { doc.removeEventListener(n, fading, true); });
        done.forEach(function (d) { d[0].removeAttribute(d[1]); });
        all('[data-xm-r]').forEach(function (e) { e.removeAttribute('data-xm-r'); });
      } };
    }

    /* ---------- what is on the page: the ideas asked for ---------- */
    function render() {
      var on = want;
      [['caps', capsOn], ['lights', lightsOn], ['hat', hatOn]].forEach(function (f) {
        if (on[f[0]] && !live[f[0]]) live[f[0]] = f[1]();
        else if (!on[f[0]] && live[f[0]]) { live[f[0]].stop(); delete live[f[0]]; }
      });
      live.newyear = on.newyear;
      if (!on.newyear) cancel();
      var needCanvas = on.snow && !still.matches;
      if (needCanvas && !cv) {
        cv = make('canvas', 'xm-snow'); ctx = cv.getContext && cv.getContext('2d');
        if (ctx) { body.appendChild(cv); made = 0; size(); } else cv = null;
      } else if (!needCanvas && cv) { cv.remove(); cv = null; flakes = []; }
      if (cv && !live.lift) live.lift = liftOn();
      else if (!cv && live.lift) { live.lift.stop(); delete live.lift; }
      wake();
    }
    function expire() { if (over()) apply([]); } /* a page left open past the last day */
    function listen() {
      ears = window.AbortController ? new AbortController() : { abort: function () {} };
      beat = setInterval(expire, 60000);
      function on(node, type, fn, capture) { node.addEventListener(type, fn, { passive: true, capture: !!capture, signal: ears.signal }); }
      on(window, 'scroll', function () { sy = window.scrollY; });
      on(window, 'resize', function () {
        if (cv) size();
        if (show) { var box = fit(show.el, show.ctx); show.w = box[0]; show.h = box[1]; }
      });
      on(doc, 'visibilitychange', function () { if (doc.hidden) { cancelAnimationFrame(raf); raf = 0; } else { expire(); wake(); } });
      ['play', 'pause', 'ended', 'emptied'].forEach(function (type) { /* step back from a playing film */
        on(doc, type, function () {
          var playing = all('video').some(function (v) { return !v.paused && !v.ended; });
          root.classList.toggle('xm-quiet', playing); quietAt = playing ? performance.now() : 0; wake();
        }, true);
      });
      themeEye = new MutationObserver(function () { if (cv) paint(); if (live.caps) live.caps.redraw(); wake(); });
      themeEye.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    }

    function apply(list, opts) {
      var had = !!want.newyear;
      want = {};
      if (!over()) String(list).split(/[\s,]+/).forEach(function (n) { if (n) want[n] = 1; });
      var any = want.snow || want.caps || want.lights || want.hat || want.newyear;
      if (any && !style) { style = doc.createElement('style'); style.textContent = CSS; doc.head.appendChild(style); listen(); }
      if (!style) return;
      render();
      if (any) { if (!had || (opts && opts.fireworks)) fire(opts && opts.fireworks); return; }
      /* nothing left: put the page back as it was */
      cancelAnimationFrame(raf); raf = 0; clearInterval(beat); ears.abort(); themeEye.disconnect(); style.remove(); style = null;
      root.classList.remove('xm-quiet');
    }

    var first = cfg.on != null ? cfg.on : me && me.getAttribute('data-on');
    apply(first != null ? first : 'snow caps lights hat newyear');
    window.xmasSet = function (list, opts) { try { apply(list, opts); } catch (e) {} };
  } catch (e) {}
})();
