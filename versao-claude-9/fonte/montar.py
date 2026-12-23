#!/usr/bin/env python3
"""Monta a versão Claude 9. Uso: python3 montar.py PASTA_DO_8.0 PASTA_DE_SAIDA"""
import sys,re,json,base64,pathlib
src,out=map(pathlib.Path,sys.argv[1:3]);here=pathlib.Path(__file__).parent;out.mkdir(parents=True,exist_ok=True)
s=(src/'index.html').read_text('utf8')
def sub(a,b,n=1):
    global s
    c=s.count(a)
    if c<1 or (n and c!=n): sys.exit(f'trecho não bate ({c}x): {a[:90]!r}')
    s=s.replace(a,b)
def first(a,b):
    global s
    if a not in s: sys.exit(f'faltou: {a[:90]!r}')
    s=s.replace(a,b,1)
# discos dos ataques
sub("function circle(x, y, r, color) {\n","function circle(x, y, r, color) {\n    if (v9FX && r > 22 && v9Disc(x, y, r, r, color)) return;\n    if (r < 0) return;\n")
sub("function ellipse(x, y, rx, ry, color) {\n","function ellipse(x, y, rx, ry, color) {\n    if (v9FX && rx > 22 && v9Disc(x, y, rx, ry, color)) return;\n")
sub("function disk(ctx, o, r, fill, stroke, width = 1) {\n","function disk(ctx, o, r, fill, stroke, width = 1) {\n    if (fill && r > 22 && globalThis.__v9Disc && globalThis.__v9Disc(o.x, o.y, r, fill)) fill = null;\n")
# cenário
a=s.index("    const t = performance.now() / 1000, step = 96;\n    if (!terrainTexture)");b=s.index("    for (let y = Math.max(0, Math.floor((camera.y - 40) / step)",a);e=s.index("\n}\nfunction visible(body)",b)
s=s[:b]+"    v9Scenery();"+s[e:]
# criaturas
a=s.index("function drawSlime(e) {\n");s=s[:a]+"function drawSlime(e) { v9Slime(e); }\nfunction drawSlime80(e) {\n"+s[a+len("function drawSlime(e) {\n"):]
i=s.index("function drawLateCreature(e, face = null)");j=s.index("function drawCaramelHammer()",i);z=s[i:j]
for x,y in [("performance.now() / 105 + e.phase","(e.v9 ? 0 : performance.now() / 105) + e.phase"),("    ellipse(e.x, e.y + e.r * .65,","    if (!e.v9) ellipse(e.x, e.y + e.r * .65,"),("    ellipse(x, y + r * .55, r * 1.2,","    if (!e.v9) ellipse(x, y + r * .55, r * 1.2,"),("    ellipse(x, y + r * .34, r * 1.35,","    if (!e.v9) ellipse(x, y + r * .34, r * 1.35,"),("    if (e.hp < e.max && !e.boss)","    if (e.hp < e.max && !e.boss && !e.v9)")]:
    assert z.count(x)==1,x; z=z.replace(x,y)
assert z.count("    if (!e.boss) {\n        ctx.fillStyle")==2; z=z.replace("    if (!e.boss) {\n        ctx.fillStyle","    if (!e.boss && !e.v9) {\n        ctx.fillStyle")
s=s[:i]+z+s[j:]
# números
k=re.search(r"            ctx\.fillStyle = '#ffe78a';\n            ctx\.font = 'bold 13px system-ui';\n            ctx\.fillText\(\(e\.isCritical \? 'CRÍTICO ' : ''\) \+ (.+), e\.x - 15, .*\n",s)
s=s[:k.start()]+"            v9Number(e, String("+k[1]+") + (e.isCritical ? '!' : ''), !!e.isCritical);\n"+s[k.end():]
# desenho principal
i=s.index("\nfunction draw() {\n");j=s.index("const hud52Now = performance.now()",i);d=s[i:j]
def ds(x,y):
    global d
    assert d.count(x)==1,(d.count(x),x[:90]); d=d.replace(x,y)
ds("    const view = { width, height,","    v9Frame();\n    const view = { width, height,")
ds("celestial.shake(), -camera.y);","celestial.shake() + v9ShakeX(), -camera.y + v9ShakeY());")
ds("circle(d.x, d.y, Math.min(10, 3 + Math.sqrt(d.value)), d.value >= 10 ? '#ffd884' : d.value >= 3 ? '#a5ceff' : '#baff72');","v9Gem(d);")
fx="        for (const e of effects)\n            if (visible(e) || (e.to && visible(e.to)))\n                drawCombatEffect(e, visualTime);\n"
al=d[d.index("        drawCavalry();"):d.index("        if (classId === 'killua')\n")]
he=d[d.index("        if (classId === 'killua')\n"):d.index("        if (player.hp > 0 || (!teamActive()")]
ds(fx+al+he,"")
txt="e.damageText || e.critical || e.isCritical"
ds("        for (const h of hazards)\n","""        const visualTime = performance.now() / 1000;
        v9Begin();
        try {
            for (const e of effects)
                if (!("""+txt+""") && (visible(e) || (e.to && visible(e.to))))
                    drawCombatEffect(e, visualTime);
"""+he+"""        }
        finally { v9End(); }
        v9Under();
"""+al+"""        v9DrawCorpses();
        b9Under();
        v9Particles(true);
        v9FX = 1;
        for (const h of hazards)
""")
ds("        for (const cast of combatCasts)\n","        v9FX = 0;\n        for (const cast of combatCasts)\n")
ds("        shadow51DrawWorld();\n        const visualTime = performance.now() / 1000;\n","        shadow51DrawWorld();\n")
ds("const paint = () => { var _a; if (e.immortal33)","const paint9 = () => { var _a; if (e.immortal33)")
ds("(e.regional ? drawRegional : e.late ? drawLateCreature : e.goblin ? drawGoblin : e.wolf ? drawWolf : drawSlime)(e); };","e.regional ? drawRegional(e) : e.late ? v9Baked(e, drawLateCreature, e.late) : e.goblin ? v9Baked(e, drawGoblin, e.goblin) : e.wolf ? v9Baked(e, drawWolf, e.wolf) : drawSlime(e); }, paint = () => { v9Track(e, paint9); b9Charge(e); v9Body(e, paint9); };")
ds("        if (player.hp > 0 || (!teamActive()","""        v9Over();
        v9Particles(false);
        if (player.hp > 0 || (!teamActive()""")
ds("            drawPlayer();\n","            v9Hero(drawPlayer);\n        for (const e of effects)\n            if (("+txt+") && visible(e))\n                drawCombatEffect(e, visualTime);\n")
ds("    if (combatStatus.get(player, 'blind')) {","    v9Air();\n    b9Banner();\n    if (combatStatus.get(player, 'blind')) {")
s=s[:i]+"\n"+(here/'visual9.js').read_text('utf8')+(here/'chefes9.js').read_text('utf8')+"globalThis.__v9Disc = (x, y, r, c) => v9FX && v9Disc(x, y, r, r, c);\n"+d+s[j:]
# arena do caos usa a mesma camada contida
sub("} for (const a of s.actors)\n    if (a.hp > 0)\n        a.engine.draw(ctx, 1, 1);","} v9Begin(); try { for (const a of s.actors)\n    if (a.hp > 0)\n        a.engine.draw(ctx, 1, 1); } finally { v9End(); } v9Under();")
# golpes especiais dos chefes
sub("            if (enemy.shadow51) {\n                shadow51Act(","            b9Act(enemy, dt * difficulty.pace * bossCadence612(enemy));\n            if (enemy.shadow51) {\n                shadow51Act(")
sub("        combatEncounters.tick(baseEnemyDt);\n        shibuyaTickCasts","        b9Tick(baseEnemyDt);\n        combatEncounters.tick(baseEnemyDt);\n        shibuyaTickCasts")
sub("const recycle = h => { h.action = null; h.owner = null;","const recycle = h => { h.action = null; h.owner = null; h.b9 = null; h.spin = 0; h.follow = h.sky = h.big = h.v9hit = 0;")
sub("function drawCast(ctx, h) {\n","function drawCast(ctx, h) {\n    if ((h.b9 || h.owner && h.owner.boss) && globalThis.__b9Draw) return globalThis.__b9Draw(ctx, h, () => (0, ooo_js_1.drawOooCastArt)(ctx, h, h.time > 0));\n")
# redesenha na hora ao mudar o tamanho: sem quadro vazio
sub("        moveCamera();\n        if ($('pauseDialog').open)\n            draw();","        moveCamera();\n        if ($('pauseDialog').open || mode === 'play')\n            draw();")
# menu e quadro
sub("""        if (!menuCanvasClean) {
            ctx.fillStyle = '#14262d';""","""        v9Menu(now);
        if (!menuCanvasClean) {
            ctx.fillStyle = '#14262d';""")
first("    const cost = performance.now() - begin;\n    trackFrame(cost);","    const cost = performance.now() - begin;\n    if (player) v9Budget(cost);\n    trackFrame(cost);")
sub('<div id="overlay"></div>','<canvas id="menu9" aria-hidden="true"></canvas><div id="overlay"></div>')
sub("ARENA SURVIVAL · 8.0","Versão Claude 9.1")
sub("<title>NEON SLIME 8.0 — Arena</title>",'<title>Neon Slime 9</title>\n<meta name="claude:search" content="Jogo de sobrevivência em arena visto de cima, com slimes, goblins e chefes em ondas. A pessoa escolhe um herói, anda, desvia, coleta cristais e escolhe cartas de evolução. Tem 50 ondas, Boss Rush e uma arena de batalhas personalizadas. Visual neon colorido, com toque ou teclado. Survivor-like, roguelike, action game.">')
font=base64.b64encode((here/'lilita-one.woff2').read_bytes()).decode()
css="<style>\n@font-face{font-family:'Lilita One';src:url(data:font/woff2;base64,"+font+") format('woff2');font-display:swap}\n"+(here/'visual9.css').read_text('utf8')+"</style>\n"
m="<script>\n/* NEON SLIME 8.0 Checkpoint 28"
sub(m,css+m)
sub("*/\n(function(){\n'use strict';\nvar definitions={","*/\nwindow.__neonStart=function(){\n'use strict';\nvar definitions={")
k=s.rindex("})();\n\n</script>");tail=s[k+len("})();\n\n</script>"):]
if '--debug' in sys.argv: first("menu();\nif (!coopEngineMode) {\n    requestAnimationFrame(frame);","window.__ev=s=>eval(s);\nmenu();\nif (!coopEngineMode) {\n    requestAnimationFrame(frame);")
k=s.rindex("})();\n\n</script>");head=s[:k]+"};\n</script>\n"
# imagens
files={}
for p in sorted((src/'imagens').rglob('*')):
    if p.is_file():
        n=p.relative_to(src/'imagens').as_posix()
        if p.suffix in('.svg','.json'):
            t=p.read_text('utf8'); files[n]=re.sub(r'>\s+<','><',re.sub(r'<!--.*?-->','',t,flags=re.S)).strip() if p.suffix=='.svg' and '<text' not in t else t
        else: files[n]=base64.b64encode(p.read_bytes()).decode()
parts=[{},{},{}];tot=[0,0,0]
for n,v in files.items():
    q=tot.index(min(tot)); parts[q][n]=v; tot[q]+=len(v)
load="<script>\n"+(here/'carregar.js').read_text('utf8')+"</script>"
js=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
(out/'web').mkdir(exist_ok=True)
for q,o in enumerate(parts): (out/'web'/f'imagens{q+1}.json').write_text(js(o),'utf8')
(out/'web'/'index.html').write_text(head+'<script>window.__neonPack=["imagens1.json","imagens2.json","imagens3.json"];</script>\n'+load+tail,'utf8')
(out/'Neon-Slime-9.0-Claude.html').write_text(head+'<script>window.__neonPack=['+js(files).replace('</','<\\/')+'];</script>\n'+load+tail,'utf8')
print(len(files),'imagens',[round(t/1e6,1) for t in tot],'MB')
