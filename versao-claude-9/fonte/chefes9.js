/* ===== NEON SLIME 9 · golpes especiais dos chefes =====
   Todo golpe avisa no chão antes de ferir e sempre deixa saída. Um especial por vez. */
let b9Queue = [], b9Busy = 0, b9Text = null, b9Dark = 0;
const b9Of = (el, ...moves) => ({ el, moves });
const b9Waves = {
    5: b9Of('gel', ['meteoros', 'Chuva de Prismas'], ['ondas', 'Tsunami de Gel'], ['pizza', 'Coroa Partida']),
    10: b9Of('terra', ['estrela', 'Caçada das Cinco Presas'], ['serpente', 'Trilha de Sangue'], ['prisao', 'Cerco da Matilha']),
    15: b9Of('fogo', ['meteoros', 'Bombardeio Real'], ['pizza', 'Corte do Rei'], ['grade', 'Marcha dos Mil Goblins']),
    20: b9Of('veneno', ['serpente', 'Serpente de Ossos'], ['prisao', 'Caixão Eterno'], ['espiral', 'Dança das Caveiras']),
    25: b9Of('fogo', ['helice', 'Roda do Inferno'], ['meteoros', 'Dia do Juízo'], ['canhao', 'Sopro do Abismo']),
    30: b9Of('raio', ['canhao', 'Rugido Primordial'], ['meteoros', 'Queda dos Céus'], ['espiral', 'Olho da Tempestade']),
    35: b9Of('raio', ['grade', 'Rede Orbital'], ['espiral', 'Enxame Imperial'], ['canhao', 'Raio da Nave-Mãe']),
    40: b9Of('raio', ['helice', 'Laser Giratório'], ['grade', 'Varredura Total'], ['nova', 'Núcleo Crítico']),
    45: b9Of('vazio', ['nova', 'Horizonte de Eventos'], ['prisao', 'Dobra do Espaço'], ['helice', 'Lâminas do Nada']),
    50: b9Of('cosmo', ['nova', 'Big Bang'], ['espiral', 'Galáxia Viva'], ['estrela', 'Constelação Final'])
};
const b9Regions = [
    b9Of('veneno', ['serpente', 'Raiz Devoradora'], ['prisao', 'Jaula de Espinhos'], ['meteoros', 'Chuva de Sementes']),
    b9Of('terra', ['ondas', 'Terremoto'], ['pizza', 'Terra Rachada'], ['meteoros', 'Avalanche de Pedra']),
    b9Of('terra', ['estrela', 'Ferrão Fantasma'], ['espiral', 'Tempestade de Areia'], ['serpente', 'Emboscada Subterrânea']),
    b9Of('veneno', ['meteoros', 'Chuva Ácida'], ['ondas', 'Salto Tóxico'], ['espiral', 'Bolhas do Pântano']),
    b9Of('raio', ['grade', 'Grade Neon'], ['helice', 'Hélice Neon'], ['canhao', 'Canhão de Fótons']),
    b9Of('fogo', ['canhao', 'Bafo de Magma'], ['serpente', 'Rio de Lava'], ['meteoros', 'Erupção Total']),
    b9Of('gelo', ['pizza', 'Era do Gelo'], ['ondas', 'Pisão Glacial'], ['prisao', 'Tumba de Gelo']),
    b9Of('vazio', ['nova', 'Eclipse'], ['helice', 'Foices do Vazio'], ['prisao', 'Mundo Fechado']),
    b9Of('raio', ['helice', 'Curto Giratório'], ['grade', 'Alta Tensão'], ['nova', 'Apagão'])
];
const b9Secret = {
    zeus: b9Of('raio', ['meteoros', 'Ira do Olimpo'], ['canhao', 'Lança de Zeus'], ['grade', 'Céu Dividido']),
    golb: b9Of('cosmo', ['nova', 'Fim de Tudo'], ['espiral', 'Caos Puro'], ['pizza', 'Realidade Fatiada']),
    maho: b9Of('gelo', ['helice', 'Roda da Adaptação'], ['pizza', 'Corte Divino'], ['ondas', 'Passo do General']),
    shadow: b9Of('vazio', ['estrela', 'Mil Cortes Sombrios'], ['prisao', 'Domínio das Sombras'], ['serpente', 'Marcha do Exército'])
};
const b9Free = [['meteoros', 'Queda Brutal'], ['helice', 'Roda Mortal'], ['ondas', 'Onda de Choque'], ['pizza', 'Corte Total'], ['serpente', 'Rastro Vivo'], ['nova', 'Explosão Suprema'], ['espiral', 'Espiral Insana'], ['prisao', 'Sem Saída'], ['grade', 'Campo Minado'], ['canhao', 'Canhão Final']];
const b9ElOf = s => ({ burn: 'fogo', freeze: 'gelo', slow: 'gelo', shock: 'raio', paralysis: 'raio', stun: 'raio', poison: 'veneno', drain: 'veneno', corruption: 'vazio', pull: 'vazio', confusion: 'vazio', blind: 'vazio', repel: 'terra' })[s] || 'gel';
const b9Color = { gel: '#ff87c8', terra: '#f2bd6c', fogo: '#ff7a3c', gelo: '#9be8ff', raio: '#7fe0ff', veneno: '#a6ee5a', vazio: '#b77bff', cosmo: '#ff9df0' };
const b9Status = { fogo: 'burn', gelo: 'slow', veneno: 'poison' };
function b9Kit(e) {
    if (e.b9kit) return e.b9kit;
    let k = e.shadow51 ? b9Secret.shadow : e.mahoraga33 ? b9Secret.maho : e.golb ? b9Secret.golb : e.zeus ? b9Secret.zeus : null;
    if (!k && !e.ooo && !e.shibuyaId) k = e.regional ? b9Regions[e.region] : b9Waves[(0, perfis_boss_js_1.bossOrigin)(e)];
    if (!k) {
        const id = String(e.shibuyaId || e.oooAsset || e.late || '') + (e.regional ? e.region : e.spawnWave || 0); let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
        const n = h % 10; k = b9Of(['gel', 'raio', 'fogo', 'vazio', 'veneno', 'gelo', 'cosmo'][(h >>> 5) % 7], b9Free[n], b9Free[(n + 3) % 10], b9Free[(n + 7) % 10]);
    }
    return e.b9kit = k;
}
function b9Cast(e, shape, at, o) {
    if (combatCasts.length >= 104 || e.hp <= 0) return;
    const el = b9Kit(e).el, warn = o.warn || .95;
    combatCasts.push({ shape, x: at.x, y: at.y, r: 40, a: 0, length: 0, half: 12, angle: .4, duration: .26, dash: false, inner: 0, oooAttack: null, oooVfx: null, status: b9Status[el] || null, damage: e.b9dmg, action: null,
        tick: 0, hitTimers: null, activated: false, delay: warn, time: warn, owner: e, color: b9Color[el], b9: el, spin: 0, ...o });
    e.activeCasts = (e.activeCasts || 0) + 1;
}
const b9At = (o, a, d) => ({ x: o.x + Math.cos(a) * d, y: o.y + Math.sin(a) * d });
const b9Later = (e, t, run) => b9Queue.push({ e, t, run });
/* Cada receita devolve a duração do especial. "p" é o fase do chefe (1 a 3). */
const b9Moves = {
    meteoros(e, p, t) { const n = 9 + p * 3; for (let i = 0; i < n; i++) b9Later(e, i * .19, () => { const a = Math.random() * TAU, q = i % 3 ? b9At(t, a, 70 + Math.random() * 150) : { x: t.x, y: t.y }; contain(Object.assign(q, { r: 1 })); b9Cast(e, 'disk', q, { r: i % 3 ? 34 : 43, sky: 1 }); }); return n * .19 + 1.2; },
    ondas(e, p) { const n = 4 + p; for (let i = 0; i < n; i++) b9Later(e, i * .3, () => b9Cast(e, 'ring', e, { r: e.r + 45 + i * 62, half: 17, warn: .8 })); if (p > 1) for (let i = 0; i < 4; i++) b9Later(e, n * .3 + .3 + i * .3, () => b9Cast(e, 'ring', e, { r: e.r + 45 + (3 - i) * 62, half: 17, warn: .8 })); return n * .3 + (p > 1 ? 2.7 : 1.1); },
    pizza(e, p, t) { const base = Math.atan2(t.y - e.y, t.x - e.x), m = 1 + p; for (let j = 0; j < m; j++) b9Later(e, j * 1.05, () => { for (let i = 0; i < 4; i++) b9Cast(e, 'cone', e, { a: base + i * TAU / 4 + j * TAU / 8, r: 330, angle: .36, warn: 1.05 }); }); return m * 1.05 + .7; },
    serpente(e, p, t) { for (let k = 0; k < p; k++) { let at = { x: e.x, y: e.y }, a = Math.atan2(t.y - e.y, t.x - e.x) + (k - (p - 1) / 2) * 1.1; for (let i = 0; i < 17; i++) b9Later(e, k * .5 + i * .13, () => { const w = Math.atan2(t.y - at.y, t.x - at.x), d = Math.atan2(Math.sin(w - a), Math.cos(w - a)); a += clamp(d, -.26, .26) + Math.sin(i * 1.3) * .22; at = b9At(at, a, 42); contain(Object.assign(at, { r: 1 })); b9Cast(e, 'disk', at, { r: 27, warn: .8 }); }); } return 3.1 + p * .5; },
    nova(e, p) { const inn = e.r + 82; b9Cast(e, 'ring', e, { r: inn + 95, half: 95, warn: 1.55, duration: .4, big: 1 }); b9Later(e, 1.75, () => b9Cast(e, 'disk', e, { r: inn + 8, warn: 1.15, big: 1 })); if (p > 2) b9Later(e, 3.2, () => b9Cast(e, 'ring', e, { r: inn + 95, half: 95, warn: 1.45, duration: .4, big: 1 })); return p > 2 ? 5 : 3.4; },
    espiral(e, p) { const arms = 2 + p, turns = 16; b9Cast(e, 'disk', e, { r: e.r + 16, warn: .9, damage: 0 }); for (let i = 0; i < turns; i++) b9Later(e, .9 + i * .16, () => { for (let k = 0; k < arms; k++) { if (hazards.length >= 110) return; const a = i * .24 * (p > 2 && i > 7 ? -1 : 1) + k * TAU / arms, v = 128; hazards.push({ ...b9At(e, a, e.r), r: 7, angle: a, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 2.9, kind: 'lateBolt', damage: e.b9dmg * .7, tint: b9Color[b9Kit(e).el], status: null, source: e }); } }); return 3.9; },
    prisao(e, p, t) { const o = { x: t.x, y: t.y }; [250, 190, 130].forEach((r, i) => b9Later(e, i * .5, () => b9Cast(e, 'ring', o, { r, half: 17, warn: .9 }))); b9Later(e, 1.75, () => b9Cast(e, 'disk', o, { r: 82, warn: 1.1, big: 1 })); if (p > 1) b9Later(e, 2.7, () => { for (let i = 0; i < 6; i++) b9Cast(e, 'line', o, { a: i * TAU / 6 + .5, length: 270, half: 13, warn: 1 }); }); return p > 1 ? 4.2 : 3.2; },
    grade(e, p, t) { const go = (v, sh, w) => { for (let i = -3; i <= 3; i++) { const q = i * 92 + sh; b9Cast(e, 'line', v ? { x: t.x + q, y: t.y - 330 } : { x: t.x - 400, y: t.y + q }, { a: v ? Math.PI / 2 : 0, length: v ? 660 : 800, half: 14, warn: w }); } }; for (let j = 0; j < 1 + p; j++) b9Later(e, j * 1.15, () => { const s = (Math.random() - .5) * 50; go(j % 2, s, 1); if (p > 2 && j === 3) go(0, s, 1.05); }); return (1 + p) * 1.15 + .6; },
    canhao(e, p, t) { for (let j = 0; j < p; j++) b9Later(e, j * 1.5, () => { const a = Math.atan2(t.y - e.y, t.x - e.x); b9Cast(e, 'line', e, { a, length: 760, half: 38, warn: 1.15, duration: .75, big: 1 }); if (p > 1) for (const s of [-1, 1]) b9Cast(e, 'line', e, { a: a + s * .62, length: 620, half: 13, warn: 1.15, duration: .5 }); }); return p * 1.5 + .7; },
    helice(e, p) { const n = 2 + p, dir = Math.random() < .5 ? -1 : 1; for (let i = 0; i < n; i++) b9Cast(e, 'line', e, { a: i * TAU / n + (e.phase || 0), length: 400, half: 11, warn: 1.1, duration: 3.2, spin: dir * (.42 + p * .05), follow: 1 }); return 4.6; },
    estrela(e, p, t) { const o = { x: t.x, y: t.y }, pts = Array.from({ length: 6 }, (_, i) => b9At(o, -Math.PI / 2 + (i * 2 % 5) * TAU / 5, 185)); for (let i = 0; i < 5; i++) b9Later(e, i * .24, () => { const a = pts[i], b = pts[i + 1]; b9Cast(e, 'line', a, { a: Math.atan2(b.y - a.y, b.x - a.x), length: distance(a, b), half: 17, warn: 1, duration: .24, dash: !e.zeus && !e.shadow51 }); }); b9Later(e, 1.7, () => b9Cast(e, 'disk', o, { r: 68, warn: 1.05, big: 1 })); return 3.2; }
};
function b9Go(e, id, name, target, ultimate) {
    const p = clamp(e.b9phase, 1, 3), power = e.zoneBoost && e.zoneBoost.power || 1;
    e.b9dmg = (e.regional ? 18 : 15 + Math.min(17, Math.min(e.spawnWave || 5, 50) * .32)) * power * (e.secret59Damage || 1);
    const time = b9Moves[id](e, p, target);
    b9Busy = time + .8; e.b9cast = 1; e.attack = Math.max(e.attack || 0, time + .3);
    b9Text = { name, color: b9Color[b9Kit(e).el], t: 1.9, ultimate }; if (ultimate) b9Dark = 1;
    v9Trauma = Math.min(1, v9Trauma + (ultimate ? .6 : .3));
    return time;
}
function b9Act(e, dt) {
    if (!isBoss612(e) || e.hp <= 0 || modConfig.freeze || modConfig.noSpawn && training) return;
    if (e.b9cast > 0) e.b9cast = Math.max(0, e.b9cast - dt);
    if (e.regional && regionAt(player) !== e.region || player.hp <= 0) return;
    const f = e.hp / e.max, phase = f > .7 ? 1 : f > .35 ? 2 : 3;
    if (e.b9phase === undefined) { e.b9phase = phase; e.b9cd = 4.5; e.b9n = 0; }
    if (phase > e.b9phase) { e.b9phase = phase; e.b9cd = Math.min(e.b9cd, .9); e.b9ult = phase === 3; }
    e.b9cd -= dt;
    if (e.activeCasts > 0 && !combatCasts.some(h => h.owner === e)) e.activeCasts = 0;
    if (e.b9cd > 0 || b9Busy > 0 || e.activeCasts > 0 || e.cast33 || combatStatus.blocked(e) || distance(e, player) > (e.zeus ? 700 : 390)) return;
    const [id, name] = b9Kit(e).moves[e.b9n++ % 3], ult = !!e.b9ult; e.b9ult = false;
    const time = b9Go(e, id, name, player, ult);
    e.b9cd = time + [6.2, 5, 3.8][phase - 1] * (e.zeus || e.shadow51 || e.mahoraga33 ? 1.35 : 1);
}
function b9Tick(dt) {
    b9Busy = Math.max(0, b9Busy - dt);
    if (b9Queue.length) { const due = []; b9Queue = b9Queue.filter(q => { if (q.e.hp <= 0 || !enemies.includes(q.e)) return false; if ((q.t -= dt) > 0) return true; due.push(q); return false; }); for (const q of due) q.run(); }
    for (const h of combatCasts) {
        if (!h.b9) continue;
        if (h.follow && h.owner) { h.x = h.owner.x; h.y = h.owner.y; }
        if (h.spin && h.time < 0) h.a += h.spin * dt;
    }
}

/* ---------- Desenho dos golpes ---------- */
const b9Noise = (i, s) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
function b9Bolt(x0, y0, x1, y1, amp, seed) { const n = Math.max(3, Math.round(Math.hypot(x1 - x0, y1 - y0) / 26)), a = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2; ctx.beginPath(); ctx.moveTo(x0, y0); for (let i = 1; i < n; i++) { const k = i / n, j = (b9Noise(i, seed) - .5) * 2 * amp; ctx.lineTo(x0 + (x1 - x0) * k + Math.cos(a) * j, y0 + (y1 - y0) * k + Math.sin(a) * j); } ctx.lineTo(x1, y1); }
function b9Path(h, k = 1) {
    ctx.beginPath();
    if (h.shape === 'line') ctx.rect(0, -h.half * k, h.length, h.half * 2 * k);
    else if (h.shape === 'cone') { ctx.moveTo(0, 0); ctx.arc(0, 0, h.r * k, -h.angle, h.angle); ctx.closePath(); }
    else if (h.shape === 'ring') { ctx.arc(0, 0, h.r + h.half, 0, TAU); ctx.moveTo(h.r - h.half, 0); ctx.arc(0, 0, Math.max(0, h.r - h.half), 0, TAU, true); }
    else ctx.arc(0, 0, h.r * k, 0, TAU);
}
function b9Warn(h, c, t) {
    const q = clamp(1 - h.time / h.delay, 0, 1), blink = h.time < .22 ? .3 : 0;
    b9Path(h); ctx.fillStyle = c + '26'; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 1.6 + q * 1.4; ctx.globalAlpha = .55 + q * .45; ctx.setLineDash([9, 6]); ctx.lineDashOffset = -t * 40; ctx.stroke(); ctx.setLineDash([]);
    ctx.globalAlpha = .32 + blink; ctx.fillStyle = c;
    if (h.shape === 'ring') { ctx.beginPath(); ctx.arc(0, 0, h.r + h.half, -Math.PI / 2, -Math.PI / 2 + TAU * q); ctx.arc(0, 0, Math.max(0, h.r - h.half), -Math.PI / 2 + TAU * q, -Math.PI / 2, true); ctx.fill(); }
    else if (h.shape === 'line') { ctx.fillRect(0, -h.half * q, h.length, h.half * 2 * q); ctx.globalAlpha = .75; ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; for (let x = (t * 170) % 64; x < h.length - 8; x += 64) { ctx.beginPath(); ctx.moveTo(x, -h.half * .45); ctx.lineTo(x + 7, 0); ctx.lineTo(x, h.half * .45); ctx.stroke(); } }
    else { b9Path(h, q); ctx.fill(); }
    if (h.sky) { const y = -Math.pow(h.time / h.delay, 1.2) * 380, s = h.r * .5; ctx.globalAlpha = 1; ctx.rotate(-h.a); const g = ctx.createLinearGradient(0, y - 90, 0, y); g.addColorStop(0, c + '00'); g.addColorStop(1, c); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-s * .2, y - 92); ctx.lineTo(s * .2, y - 92); ctx.lineTo(s, y); ctx.lineTo(-s, y); ctx.fill(); circle(0, y, s, '#1b1230'); circle(0, y, s * .8, c); circle(-s * .2, y - s * .2, s * .4, '#fff'); }
}
function b9Boom(h, el, c, t) {
    const age = clamp(-h.time / Math.max(.05, h.duration), 0, 1), fade = h.spin ? 1 : 1 - age * age, tk = Math.floor(t * 18), R = h.r;
    ctx.globalAlpha = fade; ctx.lineJoin = 'round';
    if (h.shape === 'line') {
        const L = h.length, w = h.half, pulse = 1 + Math.sin(t * 40) * .08, g = ctx.createLinearGradient(0, -w * 1.5, 0, w * 1.5);
        g.addColorStop(0, c + '00'); g.addColorStop(.2, c + 'cc'); g.addColorStop(.5, '#ffffff'); g.addColorStop(.8, c + 'cc'); g.addColorStop(1, c + '00'); ctx.fillStyle = g; ctx.fillRect(0, -w * 1.5 * pulse, L, w * 3 * pulse);
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6; for (const s of [-1, 1]) { b9Bolt(0, s * w * .4, L, s * w * .4, w * .95, tk + s); ctx.stroke(); }
        circle(0, 0, w * 1.25 * pulse, c); circle(0, 0, w * .8, '#fff');
        if (h.big) { ctx.strokeStyle = c; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { const x = ((t * 900 + i * L / 6) % L); ctx.beginPath(); ctx.ellipse(x, 0, w * .3, w * 1.25, 0, 0, TAU); ctx.stroke(); } }
        return;
    }
    if (h.shape === 'ring') {
        const a = R - h.half, b = R + h.half, g = ctx.createRadialGradient(0, 0, Math.max(0, a), 0, 0, b); g.addColorStop(0, c + '30'); g.addColorStop(.6, c + (h.big ? '90' : 'c0')); g.addColorStop(.92, '#ffffff'); g.addColorStop(1, c); b9Path(h); ctx.fillStyle = g; ctx.fill();
        const n = Math.min(44, Math.round(R / 7)); ctx.fillStyle = c; ctx.beginPath(); for (let i = 0; i < n; i++) { const q = i * TAU / n + b9Noise(i, 3) * .1, l = b + (8 + b9Noise(i, tk) * 16) * (1 - age); ctx.moveTo(Math.cos(q - .05) * b, Math.sin(q - .05) * b); ctx.lineTo(Math.cos(q) * l, Math.sin(q) * l); ctx.lineTo(Math.cos(q + .05) * b, Math.sin(q + .05) * b); } ctx.fill();
        return;
    }
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, el === 'vazio' ? '#08031a' : '#ffffff'); g.addColorStop(.35, c + 'e0'); g.addColorStop(.85, c + '70'); g.addColorStop(1, '#ffffff'); b9Path(h, h.shape === 'cone' ? 1 : .75 + .25 * Math.min(1, age * 5)); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.save(); b9Path(h, 1.18); ctx.clip();
    const n = h.shape === 'cone' ? 7 : h.big ? 16 : 9, span = h.shape === 'cone' ? h.angle * 2 : TAU, a0 = h.shape === 'cone' ? -h.angle : 0;
    for (let i = 0; i < n; i++) {
        const a = a0 + (i + .5) * span / n, k = .65 + b9Noise(i, 5) * .5, x = Math.cos(a), y = Math.sin(a);
        if (el === 'raio' || el === 'cosmo') { ctx.strokeStyle = i % 2 ? '#fff' : c; ctx.lineWidth = 2.4; b9Bolt(0, 0, x * R * k, y * R * k, R * .12, tk + i); ctx.stroke(); }
        else if (el === 'gelo') { polygon([[x * R * .2 - y * R * .07, y * R * .2 + x * R * .07], [x * R * k, y * R * k], [x * R * .2 + y * R * .07, y * R * .2 - x * R * .07]], i % 2 ? '#e9fbff' : '#6cc6ee'); }
        else if (el === 'terra') { ctx.strokeStyle = '#3a2016'; ctx.lineWidth = 3.4; b9Bolt(0, 0, x * R * k, y * R * k, R * .1, i); ctx.stroke(); const z = R * (.3 + k * .5 * (.4 + age)); polygon([[x * z - 5, y * z + 4], [x * z, y * z - 7], [x * z + 6, y * z + 3]], '#c99355'); }
        else if (el === 'fogo') { const l = R * k * (.8 + b9Noise(i, tk) * .35), w = R * .13; polygon([[-y * w, x * w], [x * l, y * l], [y * w, -x * w]], i % 2 ? '#ffd35c' : '#ff5a2c'); }
        else if (el === 'vazio') { ctx.strokeStyle = i % 2 ? c : '#f0d9ff'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(0, 0, R * (.25 + i / n * .7), a + t * 7, a + t * 7 + 1.3); ctx.stroke(); }
        else { const z = R * k * (.35 + age * .6); circle(x * z, y * z, R * .1 * (1.2 - age), i % 2 ? '#fff' : c); }
    }
    ctx.restore();
}
globalThis.__b9Draw = (g, h, art) => {
    const main = ctx, a = g.globalAlpha; ctx = g; g.save();
    try {
        const t = performance.now() / 1000, c = v9Color(h.color) && h.color.length === 7 ? h.color : '#ff87c8', el = h.b9 || b9ElOf(h.status);
        g.translate(h.x, h.y); g.rotate(h.a || 0);
        if (h.time > 0) b9Warn(h, c, t);
        else { b9Boom(h, el, c, t); if (!h.v9hit && h.activated && !h.dash) { h.v9hit = 1; v9Trauma = Math.min(1, v9Trauma + (h.big ? .55 : .16)); if (h.shape === 'disk') v9Burst(h.x, h.y, c, h.big ? 18 : 6, h.big ? 260 : 170, 4, 0); } }
        g.globalAlpha = a; art(); 
    } finally { g.restore(); ctx = main; }
};
/* Carga de energia no chefe enquanto prepara o golpe. */
function b9Charge(e) {
    if (!(e.b9cast > 0)) return;
    const c = b9Color[b9Kit(e).el], q = 1 - e.b9cast, o = ctx.globalAlpha; v9Light(e.x, e.y, e.r * 3.2 * (.6 + q * .6), c, .75);
    ctx.strokeStyle = c; ctx.lineWidth = 2.5; for (let i = 0; i < 3; i++) { const k = (1 - (q * 2 + i / 3) % 1); ctx.globalAlpha = o * (1 - k) * .9; ctx.beginPath(); ctx.arc(e.x, e.y, e.r + k * 90, 0, TAU); ctx.stroke(); } ctx.globalAlpha = o;
}
function b9Under() { b9Dark = Math.max(0, b9Dark - v9dt * .4); if (b9Dark > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, b9Dark * 2) * .42; ctx.fillStyle = '#070418'; ctx.fillRect(camera.x - 20, camera.y - 20, width + 40, height + 40); ctx.restore(); } }
function b9Banner() {
    if (!b9Text || (b9Text.t -= v9dt) <= 0) { b9Text = null; return; }
    const { name, color, t, ultimate } = b9Text, inn = clamp((1.9 - t) / .16, 0, 1), z = Math.min(ultimate ? 38 : 28, width / (name.length * .62)) * (1.5 - .5 * inn);
    ctx.save(); ctx.globalAlpha = Math.min(inn, clamp(t / .35, 0, 1)); ctx.translate(width / 2, width < height ? 84 : Math.max(height * .22, 152)); ctx.rotate(-.035); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
    const w = Math.min(width, name.length * z * .62 + 60); polygon([[-w / 2 * inn, -z * .82], [w / 2 * inn, -z * .95], [w / 2 * inn - 16, z * .42], [-w / 2 * inn + 16, z * .5]], '#0b0722c8');
    ctx.font = `${z}px "Lilita One",system-ui,sans-serif`; ctx.lineWidth = z * .2; ctx.strokeStyle = '#0b0722'; ctx.strokeText(name, 0, z * .16); ctx.fillStyle = ultimate ? '#fff' : color; ctx.fillText(name, 0, z * .16); ctx.restore();
}
