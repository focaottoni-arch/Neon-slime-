/* ===== NEON SLIME 9 · motor visual =====
   Só apresentação: não altera dano, colisão, recarga nem sorteio. */
let v9FX = 0, v9T = performance.now() / 1000, v9dt = .016, v9Clean = 1, v9Trauma = 0, v9Hurt = 0, v9Hp = null, v9Low = 0, v9Cost = 0, v9Gap = .016;
const v9Reduced = matchMedia('(prefers-reduced-motion: reduce)');
const v9Canvas = (w, h = w, opt) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', opt)]; };
const v9Rgb = new Map();
function v9Color(c) {
    let v = v9Rgb.get(c);
    if (v) return v;
    const h = /^#([0-9a-f]{3,8})$/i.exec(c);
    if (!h) return null;
    let s = h[1];
    if (s.length < 6) s = [...s].map(x => x + x).join('');
    v = [0, 2, 4, 6].map(i => i < s.length ? parseInt(s.slice(i, i + 2), 16) : 255);
    if (v9Rgb.size > 600) v9Rgb.clear();
    v9Rgb.set(c, v);
    return v;
}
const v9Mix = (c, d, t) => { const a = v9Color(c), b = v9Color(d); return '#' + [0, 1, 2].map(i => Math.round(a[i] + (b[i] - a[i]) * t).toString(16).padStart(2, '0')).join(''); };
const v9A = (v, a) => `rgba(${v[0]},${v[1]},${v[2]},${a})`;
const v9Sprites = new Map();
function v9Sprite(key, w, h, paint) {
    let c = v9Sprites.get(key);
    if (c) return c;
    const [cv, g] = v9Canvas(w, h);
    paint(g, w, h);
    if (v9Sprites.size > 700) v9Sprites.delete(v9Sprites.keys().next().value);
    v9Sprites.set(key, cv);
    return cv;
}
const v9Glow = c => v9Sprite('g' + c, 64, 64, g => { const v = v9Color(c) || [255, 255, 255], q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, v9A(v, 1)); q.addColorStop(.35, v9A(v, .42)); q.addColorStop(1, v9A(v, 0)); g.fillStyle = q; g.fillRect(0, 0, 64, 64); });
function v9Light(x, y, r, color, a) { const o = ctx.globalAlpha, m = ctx.globalCompositeOperation; ctx.globalAlpha = o * a; ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(v9Glow(color), x - r, y - r, r * 2, r * 2); ctx.globalAlpha = o; ctx.globalCompositeOperation = m; }
/* Discos chapados viram energia: miolo leve, borda luminosa. O raio não muda. */
function v9Disc(x, y, rx, ry, color) {
    const v = v9Color(color);
    if (!v || rx < 22 || ry < 12 || (v[3] === 255 && Math.min(rx, ry) < 44)) return false;
    const a = Math.min(.8, v[3] / 255 * 1.7);
    const im = v9Sprite('d' + color, 192, 192, g => {
        const q = g.createRadialGradient(96, 96, 0, 96, 96, 95);
        q.addColorStop(0, v9A(v, a * .3)); q.addColorStop(.62, v9A(v, a * .34)); q.addColorStop(.9, v9A(v, a * .8)); q.addColorStop(.965, v9A(v, Math.min(1, a * 1.5))); q.addColorStop(1, v9A(v, 0));
        g.fillStyle = q; g.fillRect(0, 0, 192, 192);
    });
    ctx.drawImage(im, x - rx, y - ry, rx * 2, ry * 2);
    return true;
}

/* ---------- Camada de ataques: fica sob os inimigos e se contém sozinha ---------- */
const v9Calm = { obito: .6, madara: .75, zoro: .8, kevin: .8, birdperson: .8, goku: .85, todoroki: .85, sasuke: .85 };
let v9Main = null, v9L = null, v9Lx, v9B, v9Bx, v9C, v9Cx, v9S, v9Sx, v9Tick = 0, v9Target = 1, v9Er = .4, v9ErT = .4;
function v9Begin() {
    const w = canvas.width, h = canvas.height;
    if (!v9L) { [v9L, v9Lx] = v9Canvas(w, h); [v9B, v9Bx] = v9Canvas(8, 8); [v9C, v9Cx] = v9Canvas(8, 8); [v9S, v9Sx] = v9Canvas(40, 24, { willReadFrequently: true }); }
    if (v9L.width !== w || v9L.height !== h) { v9L.width = w; v9L.height = h; }
    v9Lx.setTransform(1, 0, 0, 1, 0, 0); v9Lx.globalAlpha = 1; v9Lx.globalCompositeOperation = 'source-over'; v9Lx.clearRect(0, 0, w, h);
    v9Lx.setTransform(ctx.getTransform());
    v9Main = ctx; ctx = v9Lx; v9FX = 1; ctx.save();
}
function v9End() {
    ctx.restore(); ctx = v9Main; v9FX = 0;
    const w = Math.max(8, canvas.width >> 3), h = Math.max(8, canvas.height >> 3);
    for (const [c, a, b] of [[v9B, w, h], [v9C, Math.max(4, w >> 1), Math.max(4, h >> 1)]]) if (c.width !== a || c.height !== b) { c.width = a; c.height = b; }
    v9Bx.clearRect(0, 0, w, h); v9Bx.drawImage(v9L, 0, 0, w, h);
    v9Cx.clearRect(0, 0, v9C.width, v9C.height); v9Cx.drawImage(v9B, 0, 0, v9C.width, v9C.height);
    if (v9Tick++ % 3 === 0) {
        v9Sx.clearRect(0, 0, 40, 24); v9Sx.drawImage(v9C, 0, 0, 40, 24);
        const d = v9Sx.getImageData(0, 0, 40, 24).data;
        let n = 0; for (let i = 3; i < d.length; i += 4) n += d[i];
        v9ErT = clamp(n / (960 * 255) * 3.4 - .12, .08, .68);
        v9Target = clamp(1.1 - n / (960 * 255) * 1.5, .55, 1) * (v9Calm[classId] || 1);
    }
    v9Lx.setTransform(1, 0, 0, 1, 0, 0);
    v9Lx.globalCompositeOperation = 'destination-out'; v9Lx.globalAlpha = v9Er = v9ErT > v9Er ? v9ErT : v9Er + (v9ErT - v9Er) * .08; v9Lx.drawImage(v9C, 0, 0, canvas.width, canvas.height); v9Lx.globalCompositeOperation = 'source-over'; v9Lx.globalAlpha = 1;
    v9Clean = v9Target < v9Clean ? v9Target : Math.min(v9Target, v9Clean + v9dt * .7);
}
function v9Stamp(im, a, mode) { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; if (mode) ctx.globalCompositeOperation = mode; ctx.imageSmoothingEnabled = true; ctx.drawImage(im, 0, 0, canvas.width, canvas.height); ctx.restore(); }
function v9Under() { v9Stamp(v9L, .96 * v9Clean); if (!v9Low) v9Stamp(v9C, .3 * (0, graficos31_js_1.visualGlow)() * v9Clean, 'lighter'); }
function v9Over() { if (!v9Low) v9Stamp(v9L, .22 * v9Clean); }

/* ---------- Partículas ---------- */
let v9P = [];
function v9Add(x, y, vx, vy, life, size, color, kind = 0) { if (v9P.length > (v9Low ? 90 : 240) || graficos31_js_1.graphics.particles === 0) return; v9P.push({ x, y, vx, vy, life, max: life, size, color, kind }); }
function v9Burst(x, y, color, n, speed, size, kind) { n = Math.round((0, graficos31_js_1.visualParticles)(n) * (v9Low ? .5 : 1)); for (let i = 0; i < n; i++) { const a = Math.random() * TAU, s = speed * (.35 + Math.random() * .75); v9Add(x, y, Math.cos(a) * s, Math.sin(a) * s * .8 - speed * .25, .28 + Math.random() * .34, size * (.6 + Math.random() * .7), color, kind); } }
function v9Particles(front) {
    for (const p of v9P) {
        if ((p.kind === 2) === front) continue;
        const k = p.life / p.max;
        if (p.kind === 1) { const s = Math.hypot(p.vx, p.vy) || 1, l = p.size * 3.4 * k + 1; ctx.strokeStyle = p.color; ctx.lineWidth = Math.max(.6, p.size * .55 * k); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx / s * l, p.y - p.vy / s * l); ctx.stroke(); }
        else if (p.kind === 2) { const o = ctx.globalAlpha; ctx.globalAlpha = o * k * .3; circle(p.x, p.y, p.size * (1.7 - k * .9), p.color); ctx.globalAlpha = o; }
        else { circle(p.x, p.y, p.size * k, p.color); if (p.size * k > 1.8) circle(p.x - p.size * k * .3, p.y - p.size * k * .35, p.size * k * .3, '#ffffffb0'); }
    }
    ctx.lineCap = 'butt';
}

/* ---------- Criaturas ---------- */
const v9State = new WeakMap(), v9Corpses = [];
let v9Alive = new Map(), v9Prev = new Map(), v9Flashes = 0, v9Fc, v9Fx;
const v9SlimeLook = e => e.armored ? ['#647e8d', '#c2e0e2', '#33485a'] : e.boss ? ['#ba54a6', '#f49ed9', '#5d2262'] : e.fast ? ['#e78643', '#ffd28c', '#8c3c28'] : ['#48bb86', '#9ff0bc', '#14655f'];
const v9Tint = e => e.goblin ? goblins[e.goblin].color : e.wolf ? '#a8b8e0' : e.late && lateCreatures[e.late] ? lateCreatures[e.late].glow : e.regional ? (biomeBosses[e.region] || {}).accent || '#ffc974' : e.ooo ? '#ffb7dc' : e.shibuyaId ? '#a4c4ff' : v9SlimeLook(e)[0];
const v9IsSlime = e => !(e.goblin || e.wolf || e.late || e.regional || e.ooo || e.shibuyaId || e.zeus || e.shadow51 || e.immortal33 || e.mahoraga33);
function v9Body(e, paint) {
    let s = v9State.get(e);
    if (!s) v9State.set(e, s = { x: e.x, y: e.y, v: 0, vx: 0, walk: Math.random() * 6, hp: e.hp, born: e.v9old ? -9 : v9T, hit: -9, k: 0 });
    const dx = e.x - s.x, dy = e.y - s.y, far = Math.hypot(dx, dy) > 90, q = Math.min(1, v9dt * 9);
    if (v9dt > 0 && !far) { s.vx += (dx / v9dt - s.vx) * q; s.v += (Math.hypot(dx, dy) / v9dt - s.v) * q; }
    s.x = e.x; s.y = e.y;
    s.walk += v9dt * (2.4 + Math.min(11, s.v * .11));
    if (e.hp < s.hp - .01 && v9T - s.hit > .09) {
        s.hit = v9T;
        const a = Math.atan2(e.y - player.y, e.x - player.x); s.ha = a;
        for (let i = 0; i < Math.round((0, graficos31_js_1.visualParticles)(e.boss ? 2 : 4)); i++) { const b = a + (Math.random() - .5) * 1.5, z = 70 + Math.random() * 130; v9Add(e.x, e.y, Math.cos(b) * z, Math.sin(b) * z, .16 + Math.random() * .16, 2.2, i % 2 ? '#fff6d8' : v9Tint(e), 1); }
    }
    s.hp = e.hp;
    const born = clamp((v9T - s.born) / .34, 0, 1), pop = born >= 1 ? 1 : 1 + 2.4 * (born - 1) ** 3 + 1.4 * (born - 1) ** 2;
    const k = clamp(1 - (v9T - s.hit) / .17, 0, 1), slime = v9IsSlime(e), step = Math.sin(s.walk), foot = e.r * .66;
    const hop = e.boss ? .35 : 1, up = slime ? Math.max(0, step) * e.r * .42 * hop : Math.abs(step) * e.r * .09;
    let sx = 1, sy = 1;
    if (slime) { const z = step > 0 ? step * .13 : step * .17; sy += z * hop; sx -= z * hop * .85; } else { sy += step * .018; sx -= step * .012; }
    const j = k * k * (e.boss ? .07 : .24);
    sx = Math.max(.04, (sx + j) * pop); sy = Math.max(.04, (sy - j) * pop);
    const lean = slime ? clamp(s.vx * .0007, -.09, .09) : clamp(s.vx * .0011, -.12, .12) + step * .025;
    const kx = k ? Math.cos(s.ha) * k * (e.boss ? 1.5 : 5) : 0, ky = k ? Math.sin(s.ha) * k * (e.boss ? 1.5 : 4) : 0;
    ellipse(e.x, e.y + foot, e.r * (1.06 - up / e.r * .5) * pop, e.r * .32 * pop, '#060d1780');
    ctx.save();
    ctx.translate(e.x + kx, e.y + foot + ky - up); ctx.rotate(lean); ctx.scale(sx, sy); ctx.translate(-e.x, -e.y - foot);
    try { paint(); if (k > .35 && v9Flashes < 9 && e.r < 90) { v9Flashes++; v9White(e, paint, (k - .35) * 1.1); } }
    finally { ctx.restore(); }
    if (!e.boss && e.hp < e.max && (slime || e.v9bar)) v9Bar(e, slime ? v9SlimeLook(e)[1] : v9Tint(e));
}
function v9White(e, paint, a) {
    const R = e.r * 2.3, m = ctx.getTransform(), z = Math.min(3, Math.hypot(m.a, m.b)), n = Math.min(420, Math.ceil(R * 2 * z));
    if (!v9Fc) [v9Fc, v9Fx] = v9Canvas(420);
    const main = ctx, f = v9Fx;
    f.setTransform(1, 0, 0, 1, 0, 0); f.globalCompositeOperation = 'source-over'; f.clearRect(0, 0, n, n);
    f.setTransform(n / (R * 2), 0, 0, n / (R * 2), n / 2 - e.x * n / (R * 2), n / 2 - e.y * n / (R * 2));
    f.save(); ctx = f; try { paint(); } finally { ctx = main; f.restore(); }
    f.setTransform(1, 0, 0, 1, 0, 0); f.globalCompositeOperation = 'source-atop'; f.fillStyle = '#fff'; f.fillRect(0, 0, n, n);
    const o = ctx.globalAlpha; ctx.globalAlpha = o * Math.min(.8, a); ctx.drawImage(v9Fc, 0, 0, n, n, e.x - R, e.y - R, R * 2, R * 2); ctx.globalAlpha = o;
}
function v9Bar(e, color) {
    const w = Math.max(20, e.r * 1.9), x = e.x - w / 2, y = e.y - e.r * 1.25 - 8, p = clamp(e.hp / e.max, 0, 1);
    ctx.fillStyle = '#0a111ed8'; ctx.beginPath(); ctx.roundRect(x - 1.2, y - 1.2, w + 2.4, 5.4, 2.7); ctx.fill();
    if (p > .02) { ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x, y, Math.max(3, w * p), 3, 1.5); ctx.fill(); }
}
/* Slime: mesmo rosto e mesmas cores, agora com volume de gel. */
function v9Gel(c, l, d, armored, boss) {
    return v9Sprite('s' + c + (boss ? 1 : 0), 220, 190, g => {
        const path = i => { g.beginPath(); g.moveTo(110, 18 + i); g.bezierCurveTo(158 - i * .6, 18 + i, 204 - i, 70, 204 - i, 116); g.bezierCurveTo(204 - i, 158 - i * .7, 176, 176 - i, 110, 176 - i); g.bezierCurveTo(44, 176 - i, 16 + i, 158 - i * .7, 16 + i, 116); g.bezierCurveTo(16 + i, 70, 62 + i * .6, 18 + i, 110, 18 + i); g.closePath(); };
        path(0); g.fillStyle = '#101c2c'; g.fill();
        path(9); let q = g.createLinearGradient(0, 20, 0, 176); q.addColorStop(0, v9Mix(c, l, .62)); q.addColorStop(.42, c); q.addColorStop(1, v9Mix(c, d, .72)); g.fillStyle = q; g.fill();
        g.save(); path(9); g.clip();
        q = g.createRadialGradient(110, 158, 4, 110, 158, 92); q.addColorStop(0, l + 'a0'); q.addColorStop(1, l + '00'); g.fillStyle = q; g.fillRect(0, 60, 220, 130);
        for (const [x, y, r] of [[56, 128, 7], [168, 100, 9], [150, 146, 5], [76, 152, 4], [176, 134, 4]]) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = l + '58'; g.fill(); g.beginPath(); g.arc(x - r * .3, y - r * .3, r * .32, 0, TAU); g.fillStyle = '#ffffffa0'; g.fill(); }
        path(13); g.strokeStyle = l; g.globalAlpha = .75; g.lineWidth = 5; g.stroke(); g.globalAlpha = 1;
        g.restore();
        g.fillStyle = '#ffffffc8'; g.beginPath(); g.ellipse(72, 56, 25, 11, -.62, 0, TAU); g.fill(); g.beginPath(); g.ellipse(44, 84, 7, 5, -.9, 0, TAU); g.fill();
        if (armored) { path(9); g.save(); g.clip(); g.fillStyle = '#33485acc'; g.fillRect(0, 128, 220, 60); g.fillStyle = '#c2e0e2'; g.fillRect(0, 126, 220, 5); for (const x of [46, 88, 132, 174]) { g.beginPath(); g.arc(x, 146, 5, 0, TAU); g.fill(); } g.restore(); }
    });
}
function v9Slime(e) {
    const { x, y, r } = e, [c, l, d] = v9SlimeLook(e), s = v9State.get(e), look = player ? Math.atan2(player.y - y, player.x - x) : 0;
    if (e.armored) for (const side of [-1, 1]) { polygon([[x + side * r * .5, y - r * .5], [x + side * r * .98, y - r * 1.12], [x + side * r * .98, y - r * .1]], '#101c2c'); polygon([[x + side * r * .62, y - r * .5], [x + side * r * .92, y - r * .92], [x + side * r * .92, y - r * .2]], l); }
    if (e.fast) for (const side of [-1, 1]) { ellipse(x + side * r * .82, y + r * .52, r * .42, r * .26, '#101c2c'); ellipse(x + side * r * .82, y + r * .5, r * .33, r * .19, c); }
    if (e.boss) v9Light(x, y, r * 2, l, .3 + Math.sin(v9T * 3) * .08);
    ctx.drawImage(v9Gel(c, l, d, e.armored, e.boss), x - r * 1.16, y - r * 1.12, r * 2.32, r * 1.96);
    const blink = Math.sin(v9T * 1.7 + (e.phase || 0) * .13) > .985 ? .12 : 1, ox = Math.cos(look) * r * .07, oy = Math.sin(look) * r * .06;
    for (const side of [-1, 1]) { const ex = x + side * r * .34 + ox, ey = y + oy; ellipse(ex, ey, r * .16, r * .25 * blink, '#1b1f36'); if (blink === 1) { circle(ex - r * .045, ey - r * .1, r * .065, '#fff7ec'); circle(ex + r * .05, ey + r * .09, r * .03, '#ffffff90'); } }
    ellipse(x + ox, y + r * .38 + oy, r * (s && v9T - s.hit < .17 ? .13 : .2), r * (s && v9T - s.hit < .17 ? .14 : .08), '#442845');
    if (e.boss) {
        const b = Math.sin(v9T * 3) * r * .03;
        polygon([[-.58, -.55], [-.76, -1.2], [-.32, -.97], [0, -1.54], [.32, -.97], [.76, -1.2], [.58, -.55]].map(([a, t]) => [x + a * r, y + t * r + b]), '#5a2a2e');
        polygon([[-.51, -.61], [-.67, -1.08], [-.3, -.88], [0, -1.41], [.3, -.88], [.67, -1.08], [.51, -.61]].map(([a, t]) => [x + a * r, y + t * r + b]), '#ffc974');
        polygon([[0, -1.41], [.3, -.88], [.67, -1.08], [.51, -.61], [0, -.61]].map(([a, t]) => [x + a * r, y + t * r + b]), '#f09a4e');
        circle(x, y - r * .9 + b, r * .14, '#e55ea9'); circle(x - r * .04, y - r * .94 + b, r * .05, '#ffd9ee');
    }
}
/* Goblins, lobos e criaturas tardias: a arte original é preservada e ganha luz e volume. */
function v9Baked(e, draw, kind) {
    if (e.windup > 0 || e.dashing > 0) { e.v9 = 1; try { draw(e); } finally { delete e.v9; } e.v9bar = 1; return; }
    e.v9bar = 1;
    const s = v9State.get(e), frame = s ? Math.floor(((s.walk % TAU) + TAU) % TAU / TAU * 8) : 0, R = 60, N = 210;
    const im = v9Sprite('b' + kind + (e.boss ? 'B' : '') + (e.alpha ? 'A' : '') + frame, N, N, g => {
        const main = ctx, p = player, phase = frame / 8 * TAU;
        const [t, tg] = v9Canvas(N);
        tg.translate(N / 2, N / 2); tg.scale(N / R / 2, N / R / 2);
        ctx = tg; player = { x: 100, y: 0 };
        try { draw({ ...e, x: 0, y: 0, r: 20, phase, facing: 0, hp: 1, max: 1, windup: 0, dashing: 0, v9: 1 }, kind === e.late ? 1 : undefined); } finally { ctx = main; player = p; }
        tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = 'source-atop';
        let q = tg.createLinearGradient(N * .3, N * .15, N * .62, N * .85); q.addColorStop(0, '#ffffff70'); q.addColorStop(.38, '#ffffff0c'); q.addColorStop(.6, '#0a082000'); q.addColorStop(1, '#0a0820a0'); tg.fillStyle = q; tg.fillRect(0, 0, N, N);
        const [o, og] = v9Canvas(N); for (let i = 0; i < 10; i++) og.drawImage(t, Math.cos(i * TAU / 10) * 3, Math.sin(i * TAU / 10) * 3);
        og.globalCompositeOperation = 'source-in'; og.fillStyle = '#0c1526'; og.fillRect(0, 0, N, N);
        g.drawImage(o, 0, 0); g.drawImage(t, 0, 0);
    });
    const face = e.goblin ? (Math.cos(e.facing || 0) < 0 ? -1 : 1) : player && player.x < e.x ? -1 : 1, z = e.r / 20 * R;
    if (e.boss) v9Light(e.x, e.y, e.r * 2, v9Tint(e), .3);
    ctx.save(); ctx.translate(e.x, e.y); ctx.scale(face, 1); ctx.drawImage(im, -z, -z, z * 2, z * 2); ctx.restore();
}
function v9Track(e, paint) { v9Alive.set(e, paint); }
function v9Dead() {
    for (const [e, paint] of v9Prev) if (!v9Alive.has(e) && !(e.hp > 0) && enemies.indexOf(e) < 0) {
        const c = v9Tint(e); if (v9Corpses.length < 26) v9Corpses.push({ e, paint, t: v9T });
        v9Burst(e.x, e.y, c, e.boss ? 34 : 7, e.boss ? 260 : 120, e.boss ? 7 : 4.2, 0); v9Burst(e.x, e.y, '#fff4cf', e.boss ? 14 : 3, e.boss ? 320 : 170, 2.4, 1);
        if (e.boss) v9Trauma = Math.min(1, v9Trauma + .7);
    }
    v9Prev = v9Alive; v9Alive = new Map();
}
function v9DrawCorpses() {
    for (let i = v9Corpses.length; i--;) {
        const { e, paint, t } = v9Corpses[i], k = (v9T - t) / (e.boss ? .6 : .26);
        if (k >= 1 || k < 0) { v9Corpses.splice(i, 1); continue; }
        ctx.save(); ctx.globalAlpha *= 1 - k * k; ctx.translate(e.x, e.y + e.r * .66); ctx.scale(1 + k * .85, Math.max(.05, 1 - k * .92)); ctx.translate(-e.x, -e.y - e.r * .66);
        try { paint(); } catch { v9Corpses.splice(i, 1); } finally { ctx.restore(); }
    }
}

/* ---------- Herói, itens e números ---------- */
const v9H = { x: 0, y: 0, v: 0, vx: 0, step: 0, fire: 0, last: 0, dust: 0 };
function v9Hero(draw) {
    const p = player, h = v9H, dx = p.x - h.x, dy = p.y - h.y, q = Math.min(1, v9dt * 12), ok = v9dt > 0 && Math.hypot(dx, dy) < 90;
    if (ok) { h.v += (Math.hypot(dx, dy) / v9dt - h.v) * q; h.vx += (dx / v9dt - h.vx) * q; }
    h.x = p.x; h.y = p.y;
    if (fireTimer > h.last + .04) h.fire = v9T; h.last = fireTimer;
    const run = clamp(h.v / 150, 0, 1), col = classColors9(classId);
    h.step += v9dt * (3 + run * 11);
    if (run > .45 && (h.dust -= v9dt) < 0) { h.dust = .1; v9Add(p.x - Math.sign(h.vx) * 6, p.y + 13, -h.vx * .12, -8, .42, 5, '#c9d6e6', 2); }
    ellipse(p.x, p.y + 13, 17, 6, '#060d1790');
    v9Light(p.x, p.y + 4, 62, col, .26);
    const rec = clamp(1 - (v9T - h.fire) / .15, 0, 1), s = Math.sin(h.step), breath = Math.sin(v9T * 3.1) * .018 * (1 - run);
    ctx.save();
    ctx.translate(p.x + Math.cos(p.angle || 0) * rec * 3, p.y + 13 - Math.abs(s) * run * 3.2);
    ctx.rotate(clamp(h.vx * .0007, -.11, .11) + s * run * .055);
    ctx.scale(1 + rec * .07 - breath - Math.abs(s) * run * .035, 1 - rec * .06 + breath + Math.abs(s) * run * .05);
    ctx.translate(-p.x, -p.y - 13);
    try { draw(); } finally { ctx.restore(); }
}
const v9HeroTint = { luffy: '#ff7b5c', candy: '#ff8ed0', killua: '#8fdcff', shadow: '#a56dff', todoroki: '#9fe4ff', sasuke: '#a37bff', goku: '#ffb04a', ash: '#ffd84f', dio: '#ffd84f', treinador_supremo: '#c79bff', ottoni: '#b48cff', viaton: '#ff9a3c', rick: '#86ff51', ben10: '#7bea5a', sukuna: '#ff5b6b' };
const classColors9 = id => v9HeroTint[id] || (colisao_catalogo_js_1.collisionCatalog[id] || {}).color || '#73ffd0';
function v9Gem(d) {
    const big = d.value >= 10, c = big ? '#ffd884' : d.value >= 3 ? '#a5ceff' : '#baff72', r = Math.min(10, 3 + Math.sqrt(d.value)) * 1.35;
    const im = v9Sprite('gem' + c, 96, 96, g => {
        g.drawImage(v9Glow(c), 0, 0, 96, 96); const P = (pts, f) => { g.fillStyle = f; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.fill(); };
        P([[48, 16], [72, 44], [48, 82], [24, 44]], '#101c2c'); P([[48, 22], [67, 44], [48, 74], [29, 44]], c); P([[48, 22], [67, 44], [48, 44]], '#ffffff70'); P([[29, 44], [48, 44], [48, 74]], '#00000022'); P([[48, 22], [38, 44], [29, 44]], '#ffffffb0');
    });
    const b = Math.sin(v9T * 4 + d.x * .05 + d.y * .03), w = r * 2.3;
    ctx.drawImage(im, d.x - w * (1 - .1 * b), d.y - w - b * 2, w * 2 * (1 - .1 * b), w * 2);
}
let v9Texts = 0;
function v9Number(e, text, crit) {
    if (!crit && ++v9Texts > 26) return;
    const age = Math.max(0, .45 - e.life), pop = age < .1 ? .55 + age * 6.5 : 1.2 - Math.min(.2, (age - .1) * 2), z = (crit ? 19 : 13) * pop;
    ctx.globalAlpha = clamp(e.life / .14, 0, 1); ctx.font = `${z}px "Lilita One",system-ui,sans-serif`; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
    const y = e.y - 14 - age * 46; ctx.lineWidth = crit ? 5 : 3.6; ctx.strokeStyle = crit ? '#6b1530' : '#111b2c'; ctx.strokeText(text, e.x, y); ctx.fillStyle = crit ? '#ffd44d' : '#fff8e6'; ctx.fillText(text, e.x, y);
}

/* ---------- Cenário da Arena ---------- */
let v9Ground = null;
function v9Pattern() {
    if (v9Ground) return v9Ground;
    const N = 512, [c, g] = v9Canvas(N); let seed = 7; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const wrap = (x, y, r, f) => { for (const a of [-N, 0, N]) for (const b of [-N, 0, N]) if (x + a > -r && x + a < N + r && y + b > -r && y + b < N + r) f(x + a, y + b); };
    for (let i = 0; i < 46; i++) { const r = 34 + R() * 92, dark = i % 2; wrap(R() * N, R() * N, r, (x, y) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, dark ? '#03081434' : '#e2fff617'); q.addColorStop(1, dark ? '#03081400' : '#e2fff600'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }); }
    for (let i = 0; i < 80; i++) { const r = 1 + R() * 3; wrap(R() * N, R() * N, 8, (x, y) => { g.fillStyle = '#04091655'; g.beginPath(); g.ellipse(x, y + r * .5, r * 1.5, r, 0, 0, TAU); g.fill(); g.fillStyle = '#d8f2ee30'; g.beginPath(); g.ellipse(x, y, r * 1.3, r * .8, 0, 0, TAU); g.fill(); }); }
    g.lineWidth = 1.4; for (let i = 0; i < 9; i++) { let x = 50 + R() * 400, y = 50 + R() * 400, a = R() * 6; g.strokeStyle = '#03081450'; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 4; j++) { a += R() - .5; x += Math.cos(a) * 13; y += Math.sin(a) * 9; g.lineTo(x, y); } g.stroke(); }
    return v9Ground = c;
}
const v9Bio = [['#4e8f5a', '#a6df7a', '#21483a'], ['#7b8b99', '#c3d2d6', '#3c4957'], ['#74a259', '#cfe38a', '#4a5a34'], ['#6d8b4a', '#c7d974', '#33452c'], ['#3b86b0', '#a4ecff', '#173d5e'], ['#5b3a44', '#ff9d5c', '#2b1c25'], ['#8fc4d4', '#effcff', '#456f8c'], ['#7a55b4', '#dcb0ff', '#392358'], ['#33525c', '#7dffd8', '#182c36']];
function v9Prop(z, kind) {
    return v9Sprite('p' + z + '_' + kind, 200, 220, g => {
        const [c, l, d] = v9Bio[z], P = (pts, f) => { g.fillStyle = f; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.fill(); }, E = (x, y, a, b, f) => { g.fillStyle = f; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, TAU); g.fill(); }, lin = (y0, y1, a, b) => { const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, a); q.addColorStop(1, b); return q; }, halo = (x, y, r, col, a) => { g.globalAlpha = a; g.drawImage(v9Glow(col), x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
        E(100, 192, 62, 16, '#050b1666');
        if (z === 0 || z === 3) {
            if (kind === 3) { E(100, 176, 78, 34, '#0c1a26'); E(100, 174, 72, 29, lin(145, 204, v9Mix(c, '#3aa9a0', .6), d)); E(82, 166, 40, 10, '#d9fff440'); E(126, 184, 10, 5, '#8fd66e'); E(130, 181, 4, 3, '#ffb2dd'); return; }
            if (kind === 2) { for (const [x, y, s] of [[70, 178, 1], [116, 186, 1.35], [146, 178, .8]]) { E(x, y, 5 * s, 15 * s, '#e9d9bd'); g.fillStyle = lin(y - 34 * s, y - 8 * s, z ? '#d8a6ff' : '#ff9a8c', z ? '#6d3fa8' : '#b23a55'); g.beginPath(); g.ellipse(x, y - 13 * s, 20 * s, 17 * s, 0, Math.PI, TAU); g.fill(); E(x - 7 * s, y - 21 * s, 3 * s, 2.4 * s, '#fff'); E(x + 7 * s, y - 18 * s, 2.2 * s, 2 * s, '#fff'); } halo(110, 165, 60, z ? '#c78bff' : '#ff9a8c', .3); return; }
            g.fillStyle = lin(120, 194, '#a37b55', '#4b3327'); P([[88, 194], [92, 120], [109, 120], [113, 194], [124, 199], [78, 199]], g.fillStyle);
            for (const [x, y, r] of [[62, 108, 34], [138, 108, 34], [100, 118, 40], [76, 72, 36], [124, 72, 36], [100, 46, 36]]) { E(x, y, r + 4, r * .86 + 4, '#0d1c26'); }
            for (const [x, y, r] of [[62, 108, 34], [138, 108, 34], [100, 118, 40], [76, 72, 36], [124, 72, 36], [100, 46, 36]]) { E(x, y, r, r * .86, lin(y - r, y + r, v9Mix(c, l, .34), d)); E(x - r * .22, y - r * .34, r * .52, r * .26, l + '66'); }
            if (kind) for (const [x, y] of [[66, 100], [132, 88], [100, 124]]) { E(x, y, 5, 6, '#ff7d86'); E(x - 1.5, y - 2, 1.6, 1.6, '#fff'); }
        } else if (z === 4 && kind >= 2) {
            if (kind === 2) { halo(100, 96, 78, '#73ffd0', .5); g.fillStyle = '#0a1524'; g.beginPath(); g.roundRect(80, 92, 40, 104, 10); g.fill(); g.fillStyle = lin(96, 192, '#4a5f9c', '#1c2550'); g.beginPath(); g.roundRect(85, 97, 30, 94, 7); g.fill(); g.fillStyle = '#ffffff30'; g.fillRect(89, 102, 5, 82); E(100, 80, 25, 25, '#0a1524'); E(100, 80, 20, 20, '#1fa88f'); E(100, 78, 14, 14, '#73ffd0'); E(94, 72, 5, 4, '#fff'); for (const y of [122, 142, 162]) { g.fillStyle = '#73ffd0'; g.fillRect(98, y, 12, 4); } }
            else { P([[34, 194], [44, 160], [84, 138], [132, 144], [166, 176], [164, 196]], '#0a1524'); P([[39, 190], [48, 163], [86, 143], [98, 168], [72, 192]], '#6d84b8'); P([[86, 143], [130, 148], [122, 176], [98, 168]], '#46598f'); P([[130, 148], [160, 178], [158, 192], [72, 192], [98, 168], [122, 176]], '#26315f'); g.strokeStyle = '#ff7ac0'; g.lineWidth = 3; g.beginPath(); g.moveTo(98, 168); g.lineTo(90, 180); g.lineTo(104, 190); g.stroke(); halo(98, 180, 26, '#ff7ac0', .5); }
        } else if (z === 4 || z === 6 || z === 7) {
            halo(100, 130, 96, l, .34);
            const sh = kind % 2 ? [[62, 186, 17, 74, -.24], [138, 188, 15, 58, .28], [100, 192, 25, 122, .03]] : [[74, 188, 20, 104, -.14], [128, 190, 22, 82, .17], [100, 194, 14, 48, 0]];
            for (const [x, y, w, h, a] of sh) { g.save(); g.translate(x, y); g.rotate(a); P([[-w - 3, -h * .22], [-w * .62, -h * .8], [0, -h - 6], [w * .75, -h * .74], [w + 3, -h * .2], [w * .5, 4], [-w * .55, 4]], '#0d1a2c'); P([[-w, -h * .22], [-w * .55, -h * .78], [0, -h], [0, 0], [-w * .5, 0]], lin(-h, 0, v9Mix(c, l, .6), c)); P([[0, -h], [w * .68, -h * .72], [w, -h * .2], [w * .45, 0], [0, 0]], lin(-h, 0, c, d)); P([[0, -h], [w * .3, -h * .62], [0, -h * .3], [-w * .2, -h * .62]], l + 'd0'); g.strokeStyle = '#ffffffb0'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-w * .55, -h * .74); g.lineTo(0, -h + 3); g.stroke(); g.restore(); }
            E(100, 193, 48, 8, d); E(84, 191, 18, 5, c); E(124, 192, 14, 4, v9Mix(c, l, .3));
        } else if (z === 1) {
            if (kind % 2) { P([[72, 196], [76, 84], [124, 76], [128, 196]], '#101b2a'); P([[76, 192], [80, 88], [104, 84], [104, 192]], lin(80, 192, l, c)); P([[104, 84], [120, 80], [124, 192], [104, 192]], lin(80, 192, c, d)); g.strokeStyle = d; g.lineWidth = 3; for (const y of [116, 144, 170]) { g.beginPath(); g.moveTo(78, y); g.lineTo(122, y - 3); g.stroke(); } P([[66, 90], [72, 74], [128, 66], [134, 82]], l); halo(100, 132, 34, '#7dffd8', .55); g.strokeStyle = '#a8ffe6'; g.lineWidth = 3; g.beginPath(); g.moveTo(100, 122); g.lineTo(108, 132); g.lineTo(100, 142); g.lineTo(92, 132); g.closePath(); g.stroke(); }
            else { P([[36, 194], [44, 146], [82, 122], [130, 130], [164, 168], [160, 196]], '#101b2a'); P([[41, 190], [49, 149], [84, 127], [96, 160], [70, 192]], l); P([[84, 127], [128, 134], [120, 170], [96, 160]], c); P([[128, 134], [158, 170], [154, 192], [70, 192], [96, 160], [120, 170]], d); E(70, 150, 12, 4, '#8fd66e90'); }
        } else if (z === 2) {
            if (kind % 2) { P([[30, 194], [58, 138], [104, 126], [150, 150], [170, 194]], '#2a1c1c'); P([[36, 191], [61, 142], [104, 130], [96, 191]], '#e0ae72'); P([[104, 130], [147, 153], [164, 191], [96, 191]], '#a5714a'); P([[61, 142], [104, 130], [99, 150], [58, 160]], '#f6d49b'); }
            else { const arm = (x, y, w, h) => { g.fillStyle = '#142419'; g.beginPath(); g.roundRect(x - 4, y - 4, w + 8, h + 8, w / 2 + 4); g.fill(); const q = g.createLinearGradient(x, 0, x + w, 0); q.addColorStop(0, l); q.addColorStop(.35, c); q.addColorStop(1, d); g.fillStyle = q; g.beginPath(); g.roundRect(x, y, w, h, w / 2); g.fill(); }; arm(50, 108, 18, 44); arm(50, 136, 44, 18); arm(134, 88, 17, 44); arm(108, 116, 42, 17); arm(84, 56, 32, 138); E(100, 52, 11, 8, '#ff7da8'); E(96, 50, 4, 3, '#ffd0e0'); }
        } else if (z === 5) {
            halo(100, 160, 90, '#ff7a3c', .5); P([[26, 194], [50, 138], [82, 104], [126, 98], [160, 150], [174, 194]], '#150e16'); P([[33, 190], [54, 142], [84, 110], [92, 190]], lin(100, 190, '#7a5059', '#3b2630')); P([[84, 110], [124, 104], [154, 152], [166, 190], [92, 190]], lin(100, 190, '#54343e', '#25161f')); g.lineJoin = 'round'; for (const [w, col] of [[9, '#ff5a2c'], [4.5, '#ffb24d'], [1.8, '#fff1b8']]) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(50, 186); g.lineTo(76, 158); g.lineTo(92, 168); g.lineTo(112, 130); g.lineTo(122, 146); g.lineTo(146, 176); g.stroke(); }
        } else {
            halo(100, 128, 86, '#7dffd8', .35); g.fillStyle = '#0a141d'; g.beginPath(); g.roundRect(48, 82, 104, 114, 12); g.fill(); g.fillStyle = lin(86, 192, '#55808a', '#223a45'); g.beginPath(); g.roundRect(53, 87, 94, 104, 9); g.fill(); g.fillStyle = '#071a20'; g.beginPath(); g.roundRect(62, 96, 76, 48, 5); g.fill(); g.strokeStyle = '#7dffd8'; g.lineWidth = 3; g.beginPath(); if (kind % 2) { g.moveTo(68, 122); g.lineTo(82, 122); g.lineTo(90, 106); g.lineTo(102, 136); g.lineTo(110, 122); g.lineTo(132, 122); } else for (let i = 0; i < 3; i++) { g.moveTo(70, 108 + i * 12); g.lineTo(98 + i * 14, 108 + i * 12); } g.stroke(); for (const [x, col] of [[74, '#ff6b81'], [94, '#ffd35c'], [114, '#7dffd8']]) E(x, 166, 5, 5, col); E(88, 90, 24, 2, '#ffffff70');
        }
    });
}
function v9Decal(z, k) {
    return v9Sprite('t' + z + k, 84, 48, g => { const [c, l, d] = v9Bio[z]; if (k === 2) { g.fillStyle = d + '90'; g.beginPath(); g.ellipse(42, 32, 26, 8, 0, 0, TAU); g.fill(); g.fillStyle = c + '80'; g.beginPath(); g.ellipse(38, 30, 15, 4.5, 0, 0, TAU); g.fill(); return; } for (let i = 0; i < 7; i++) { const x = 16 + i * 8, h = 12 + (i * 7 + k * 5) % 15; g.fillStyle = i % 2 ? c + 'c8' : l + '90'; g.beginPath(); g.moveTo(x - 3.4, 42); g.quadraticCurveTo(x - 1, 42 - h * .6, x + (i - 3) * 2.1, 42 - h); g.quadraticCurveTo(x + 2.5, 42 - h * .4, x + 3.4, 42); g.fill(); } if (k === 1) for (const [x, y] of [[26, 24], [52, 20]]) { g.fillStyle = l; g.beginPath(); g.arc(x, y, 3.6, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 1.5, 0, TAU); g.fill(); } });
}
function v9Scenery() {
    const step = 96, x0 = Math.max(0, camera.x), y0 = Math.max(0, camera.y), x1 = Math.min(worldSize, camera.x + width), y1 = Math.min(worldSize, camera.y + height), tile = v9Pattern();
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
    for (let y = Math.floor(y0 / 512) * 512; y < y1; y += 512) for (let x = Math.floor(x0 / 512) * 512; x < x1; x += 512) ctx.drawImage(tile, x, y, 512.5, 512.5);
    ctx.restore();
    for (let y = Math.max(0, Math.floor((camera.y - 80) / step) * step); y < Math.min(worldSize, camera.y + height + 130); y += step)
        for (let x = Math.max(0, Math.floor((camera.x - 80) / step) * step); x < Math.min(worldSize, camera.x + width + 80); x += step) {
            const seed = terrainSeed(x, y), z = (0, transicoes_js_1.decorativeBiome)(x + step / 2, y + step / 2, regionSize, seed), dx = x + 16 + seed % 64, dy = y + 17 + (seed >>> 11) % 62;
            if ((seed >>> 9) % 7 < 3) ctx.drawImage(v9Decal(z, (seed >>> 6) % 3), dx - 21, dy - 18, 42, 24);
            const grove = terrainSeed(Math.floor(x / 288) * 288 + 5, Math.floor(y / 288) * 288 + 9) >>> 13;
            if (seed % 6 >= (grove % 5 === 0 ? 4 : grove % 5 < 3 ? 1 : 0)) continue;
            const s = (.26 + ((seed >>> 5) % 7) * .042) * (z === 0 || z === 3 ? 1.08 : 1), kind = (seed >>> 9) % 4, sway = (z === 0 || z === 3) && kind < 2 ? Math.sin(v9T * 1.1 + seed) * .035 : 0;
            ctx.save(); ctx.transform(1, 0, sway, 1, dx, dy + 18); ctx.drawImage(v9Prop(z, kind), -100 * s, -194 * s, 200 * s, 220 * s); ctx.restore();
            if ([4, 5, 7, 8].includes(z) && !v9Low) v9Light(dx, dy, 44, v9Bio[z][1], .1 + Math.sin(v9T * 1.8 + seed) * .06);
        }
}
let v9Motes = null, v9Vig = null, v9VigKey = '';
function v9Air() {
    if (!v9Reduced.matches && !v9Low && graficos31_js_1.graphics.particles) {
        v9Motes || (v9Motes = Array.from({ length: 30 }, (_, i) => ({ x: Math.random(), y: Math.random(), s: .5 + Math.random(), p: i * 1.7 })));
        const z = mapName === 'Arena Neon' ? regionAt(player) : mapName === 'Shibuya' ? 7 : 0, col = ['#d9ff8a', '#c9f7ee', '#ffe1a0', '#cbff72', '#8fe8ff', '#ff9a4d', '#ffffff', '#d59bff', '#7dffd8'][z] || '#c9f7ee', fall = z === 6 ? 34 : z === 5 ? -30 : -5;
        for (const m of v9Motes) { const W = width + 60, H = height + 60, x = ((m.x * W + Math.sin(v9T * .5 + m.p) * 24 - camera.x * .9 * m.s) % W + W) % W - 30, y = ((m.y * H + v9T * fall * m.s - camera.y * .9 * m.s) % H + H) % H - 30; v9Light(x, y, (z === 6 ? 5 : 8) * m.s, col, z === 6 ? .75 : .3 + .3 * Math.sin(v9T * 2 + m.p)); }
    }
    const key = width + 'x' + height;
    if (key !== v9VigKey) { v9VigKey = key; const [c, g] = v9Canvas(256, 144); g.scale(1, 144 / 256); const q = g.createRadialGradient(128, 128, 70, 128, 128, 186); q.addColorStop(0, '#040814' + '00'); q.addColorStop(1, '#040814' + 'b8'); g.fillStyle = q; g.fillRect(0, 0, 256, 256); v9Vig = c; }
    ctx.drawImage(v9Vig, 0, 0, width, height);
    if (v9Hurt > 0) { const o = ctx.globalAlpha; ctx.globalAlpha = v9Hurt * .34; const s = v9Sprite('hurt', 128, 128, g => { const q = g.createRadialGradient(64, 64, 34, 64, 64, 88); q.addColorStop(0, '#ff254800'); q.addColorStop(1, '#ff2548'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }); ctx.drawImage(s, 0, 0, width, height); ctx.globalAlpha = o; }
}
function v9Frame() {
    const t = performance.now() / 1000; if (t - v9T < .2) v9Gap += (t - v9T - v9Gap) * .04; v9dt = Math.min(.05, Math.max(0, t - v9T)); v9T = t; v9Flashes = v9Texts = 0;
    if (pauseDialog.open) v9dt = 0;
    v9Dead();
    let n = 0; for (const p of v9P) if ((p.life -= v9dt) > 0) { p.x += p.vx * v9dt; p.y += p.vy * v9dt; const f = Math.exp(-3.2 * v9dt); p.vx *= f; p.vy = p.vy * f + (p.kind ? 0 : 190 * v9dt); v9P[n++] = p; } v9P.length = n;
    if (v9Hp !== null && player.hp < v9Hp - .5) { v9Hurt = 1; v9Trauma = Math.min(1, v9Trauma + .32); v9Burst(player.x, player.y, '#ff6b7d', 6, 150, 2.6, 1); }
    v9Hp = player.hp; v9Hurt = Math.max(0, v9Hurt - v9dt * 2.6); v9Trauma = Math.max(0, v9Trauma - v9dt * 1.7);
}
/* Em aparelho lento, corta enfeites antes de cortar fluidez. */
function v9Budget(ms) { v9Cost += (ms - v9Cost) * .04; if (v9Cost > 13 || v9Gap > .026) v9Low = 1; else if (v9Cost < 6 && v9Gap < .0185) v9Low = 0; }
const v9ShakeX = () => v9Reduced.matches ? 0 : Math.sin(v9T * 51) * v9Trauma * v9Trauma * 9 * graficos31_js_1.graphics.shake / 100;
const v9ShakeY = () => v9Reduced.matches ? 0 : Math.sin(v9T * 67 + 1) * v9Trauma * v9Trauma * 7 * graficos31_js_1.graphics.shake / 100;

/* ---------- Menu vivo ---------- */
let v9Mc = null, v9Mx, v9Slimes = null;
function v9Menu(now) {
    if (!v9Mc) { v9Mc = $('menu9'); if (!v9Mc) return; v9Mx = v9Mc.getContext('2d'); }
    const W = v9Mc.clientWidth, H = v9Mc.clientHeight, z = Math.min(devicePixelRatio || 1, 1.5); if (!W || !H) return;
    if (v9Mc.width !== Math.round(W * z) || v9Mc.height !== Math.round(H * z)) { v9Mc.width = Math.round(W * z); v9Mc.height = Math.round(H * z); }
    const t = v9Reduced.matches ? 4 : now / 1000, g = v9Mx, main = ctx; v9T = now / 1000; ctx = g;
    try {
        g.setTransform(z, 0, 0, z, 0, 0);
        let q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#0d1033'); q.addColorStop(.45, '#2a1c5c'); q.addColorStop(.72, '#0f5a6b'); q.addColorStop(1, '#0a2a38'); g.fillStyle = q; g.fillRect(0, 0, W, H);
        const mx = W * .28, my = H * .36, mr = Math.min(W, H) * .3;
        v9Light(mx, my, mr * 2.6, '#73ffd0', .3); circle(mx, my, mr, '#1f8f8f55'); circle(mx, my, mr * .82, '#3fd0b440');
        for (let i = 0; i < 46; i++) { const x = (i * 397 % 1000) / 1000 * W, y = (i * 613 % 1000) / 1000 * H * .6; circle(x, y, 1 + i % 3 * .5, `rgba(214,255,240,${.35 + .35 * Math.sin(t * 1.4 + i)})`); }
        const hill = (base, amp, col, s, sp) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W + 24; x += 24) g.lineTo(x, H * base - amp * (Math.sin(x * s + sp) + .6 * Math.sin(x * s * 2.3 + sp * 2))); g.lineTo(W, H); g.fill(); };
        hill(.68, H * .06, '#1a2a63', .006, 1); hill(.76, H * .045, '#12405e', .009, 3.2);
        for (let i = 0; i < 9; i++) { const s = H / 720 * (.75 + (i * 37 % 50) / 100), x = (i + .5) / 9 * W + (i % 2 ? 20 : -16); g.drawImage(v9Prop([4, 0, 7, 3, 4, 1, 7, 8, 4][i], i % 2), x - 100 * s, H * .84 - 194 * s, 200 * s, 220 * s); }
        q = g.createLinearGradient(0, H * .8, 0, H); q.addColorStop(0, '#176d68'); q.addColorStop(1, '#0a2733'); g.fillStyle = q; g.beginPath(); g.ellipse(W / 2, H * 1.22, W * .85, H * .42, 0, 0, TAU); g.fill();
        g.strokeStyle = '#73ffd0'; g.globalAlpha = .55; g.lineWidth = 2; g.stroke(); g.globalAlpha = 1;
        v9Slimes || (v9Slimes = Array.from({ length: 7 }, (_, i) => ({ u: i / 7, v: (i % 2 ? 1 : -1) * (.016 + i * .003), fast: i === 2 || i === 5, armored: i === 4, r: 20 + i * 41 % 17, phase: i * 9 })));
        for (const s of v9Slimes) { const x = ((s.u + t * s.v) % 1.2 + 1.2) % 1.2 * W - W * .1, h = Math.sin(t * 5 + s.phase), up = Math.max(0, h), r = s.r * Math.max(.7, H / 720), y = H * (.88 + (s.phase % 5) * .016); ellipse(x, y + r * .7, r * (1 - up * .3), r * .28, '#04101a88'); g.save(); g.translate(x, y + r * .66 - up * r * .9); g.scale(1 - h * .11, 1 + h * .13); g.translate(-x, -y - r * .66); v9Slime({ ...s, x, y, r }); g.restore(); }
        for (let i = 0; i < 24; i++) v9Light((i * 271 % 1000) / 1000 * W + Math.sin(t * .6 + i) * 20, H - ((t * (12 + i % 7 * 4) + i * 97) % H), 9 + i % 3 * 4, i % 3 ? '#73ffd0' : '#d9a0ff', .55);
    } finally { ctx = main; }
}
