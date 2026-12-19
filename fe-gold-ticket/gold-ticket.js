/*!
 * <fe-gold-ticket> — For Effect gouden Challenge Ticket (3D, draait en slaat om).
 * Zelfstandige Web Component, geen libraries nodig. Werkt in elke webpagina, React/Vue/Next,
 * en in een native app via een WebView (zie embed.html en README.md).
 *
 * Gebruik:
 *   <script src="gold-ticket.js"></script>
 *   <fe-gold-ticket prize-1="€250 cash" prize-2="Glazen trofee" prize-3="Gouden medaille"
 *                   number="001" background="stage"></fe-gold-ticket>
 *
 * Attributen (allemaal optioneel):
 *   prize-1, prize-2, prize-3   de drie prijzen op de achterkant (komen uit je back-end)
 *   number                      ticketnummer op de voorkant (standaard "001")
 *   background                  "stage" = donkere achtergrond + zwevende gouden balletjes, "none" = transparant (standaard)
 *   autoplay                    "false" zet het vanzelf draaien uit (standaard aan)
 *   interactive                 "false" zet slepen/tikken uit (standaard aan)
 *   side                        "front" of "back" om met de hand een kant te tonen (zet autoplay uit)
 *   assets                      map met logo.png en fonts/ (standaard: dezelfde map als dit script)
 * Methodes: el.flip(), el.show('front'|'back'), el.renderAt(seconden)  (vaste frames, bv. voor video)
 * Event: 'sidechange' met detail {side:'front'|'back'}
 *
 * For Effect-app (lev. challenge-fase2e2) — kleine aanpassingen, uiterlijk ongewijzigd:
 *   [FE-1] extra attributen: tagline (regel onder "For Effect Challenge"), label (onder het
 *          nummer) en nr-prefix (het "Nº" boven het nummer; leeg = weg). Zonder deze
 *          attributen ziet het ticket er precies zo uit als aangeleverd.
 *   [FE-2] pauzeert buiten beeld en als de app op de achtergrond staat (batterij).
 *   [FE-3] het goudstof-canvas wordt alleen opnieuw opgezet als de maat verandert.
 *   [FE-4] prefers-reduced-motion: ook het goudstof staat stil (één keer getekend).
 */
(() => {
  const SCRIPT_BASE = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/[^/]*$/, '') : './';
  const LOOP = 7.2;                 // seconden: voorkant vasthouden → omslaan → achterkant vasthouden → omslaan
  const W = 2 * Math.PI / LOOP;     // alle golfbewegingen zijn veelvouden hiervan, dus de loop is naadloos
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ease = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;

  // lettertypes één keer op documentniveau registreren (@font-face werkt niet binnen een shadow root)
  function loadFonts(base) {
    if (document.getElementById('fe-gold-ticket-fonts')) return;
    const st = document.createElement('style'); st.id = 'fe-gold-ticket-fonts';
    st.textContent = `
@font-face{font-family:'FE Archivo';src:url(${base}fonts/archivo-wdth.woff2) format('woff2');font-weight:100 900;font-stretch:62% 125%;font-display:block}
@font-face{font-family:'FE Serif';src:url(${base}fonts/instrument-serif-italic.woff2) format('woff2');font-style:italic;font-weight:400;font-display:block}
@font-face{font-family:'FE Inter';src:url(${base}fonts/inter-600.woff2) format('woff2');font-weight:600;font-display:block}
@font-face{font-family:'FE Inter';src:url(${base}fonts/inter-800.woff2) format('woff2');font-weight:800;font-display:block}
@font-face{font-family:'FE Inter';src:url(${base}fonts/inter-900.woff2) format('woff2');font-weight:900;font-display:block}`;
    document.head.appendChild(st);
  }

  // guilloche-gravure (golflijnen + rozet achter het medaillon)
  const GUIL = (() => {
    let p = '';
    for (let k = 0; k < 30; k++) { let d = ''; for (let x = 0; x <= 760; x += 8) { const y = 190 + Math.sin(x / 36 + k * .45) * (52 + k * 4.2) * Math.cos(x / 240 + k * .12); d += (x ? 'L' : 'M') + x + ',' + y.toFixed(1); } p += `<path d="${d}" fill="none" stroke="#5a3605" stroke-width=".7"/>`; }
    let r = '';
    for (let k = 0; k < 14; k++) { let d = ''; for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 2, rr = 96 + 12 * Math.sin(a * 9 + k * .5) + k * 3; d += (i ? 'L' : 'M') + (142 + Math.cos(a) * rr).toFixed(1) + ',' + (190 + Math.sin(a) * rr).toFixed(1); } r += `<path d="${d}Z" fill="none" stroke="#5a3605" stroke-width=".6"/>`; }
    return `<svg class="gu" viewBox="0 0 760 380" width="760" height="380">${p}${r}</svg>`;
  })();

  const CSS = `
:host{display:block;position:relative;aspect-ratio:1.6;min-height:200px;contain:layout paint;-webkit-tap-highlight-color:transparent}
:host([background=stage]){background:radial-gradient(70% 55% at 50% 45%,#2a1d10 0%,#140e08 55%,#0d0a07 100%)}
.view{position:absolute;inset:0;touch-action:pan-y;user-select:none;-webkit-user-select:none;overflow:hidden}
:host(:not([interactive=false])) .view{cursor:grab}
canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.shadow{position:absolute;left:50%;bottom:7%;width:62%;height:9%;transform:translateX(-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.7),rgba(0,0,0,0));filter:blur(6px)}
.tw{position:absolute;left:50%;top:47%;width:760px;height:380px;margin:-190px 0 0 -380px;perspective:1700px}
.tkt{position:absolute;inset:0;transform-style:preserve-3d;will-change:transform}
.face,.edge{position:absolute;inset:0;border-radius:26px;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.face{-webkit-mask-image:radial-gradient(circle at var(--nx) 0,transparent 23px,#000 24px),radial-gradient(circle at var(--nx) 380px,transparent 23px,#000 24px);-webkit-mask-composite:source-in;mask-image:radial-gradient(circle at var(--nx) 0,transparent 23px,#000 24px),radial-gradient(circle at var(--nx) 380px,transparent 23px,#000 24px);mask-composite:intersect}
.front{--nx:560px;transform:translateZ(4px)}
.back{--nx:200px;transform:rotateY(180deg) translateZ(4px)}
.edge{backface-visibility:visible;-webkit-backface-visibility:visible;-webkit-mask-image:radial-gradient(circle at 560px 0,transparent 23px,#000 24px),radial-gradient(circle at 560px 380px,transparent 23px,#000 24px);-webkit-mask-composite:source-in;mask-image:radial-gradient(circle at 560px 0,transparent 23px,#000 24px),radial-gradient(circle at 560px 380px,transparent 23px,#000 24px);mask-composite:intersect;background:linear-gradient(100deg,#5c3a08,#b98429 30%,#f1d488 48%,#9a6814 66%,#4e3106)}
.gold{position:absolute;inset:0;background:linear-gradient(112deg,#6b420c 0%,#b5802a 10%,#e9c27c 20%,#fff0d2 26%,#d9a24c 34%,#8a5912 46%,#c48f3c 56%,#f0d299 64%,#fff7e8 69%,#d09c46 77%,#82530f 89%,#bb8833 100%);background-size:300% 100%;background-position:var(--gx,50%) 0}
.brush{position:absolute;inset:0;opacity:.5;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='760' height='380'><filter id='b'><feTurbulence type='fractalNoise' baseFrequency='0.004 0.9' numOctaves='2' seed='7'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .9 0'/></filter><rect width='760' height='380' filter='url(%23b)'/></svg>")}
.gu{position:absolute;inset:0;opacity:.42;mix-blend-mode:multiply}
.rim{position:absolute;inset:0;border-radius:26px;box-shadow:inset 0 2px 0 rgba(255,250,225,.9),inset 0 -3px 0 rgba(80,45,0,.5),inset 2px 0 0 rgba(255,240,200,.35),inset -2px 0 0 rgba(90,55,5,.35)}
.fr{position:absolute;inset:16px;border:2px solid rgba(100,62,8,.55);border-radius:18px;box-shadow:0 1px 0 rgba(255,245,210,.5),inset 0 1px 0 rgba(255,245,210,.45)}
.fr2{position:absolute;inset:24px;border:1px solid rgba(100,62,8,.3);border-radius:12px}
.pf{position:absolute;top:30px;bottom:30px;border-left:4px dotted rgba(90,55,5,.55);filter:drop-shadow(1px 0 0 rgba(255,245,210,.5))}
.eng{color:rgba(66,40,4,.88);text-shadow:0 1px 0 rgba(255,246,214,.6),0 -1px 0 rgba(60,34,0,.25)}
.md{position:absolute;left:44px;top:92px;width:196px;height:196px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#fff 0%,#fbf6ec 45%,#ece0c8 100%);box-shadow:inset 0 0 0 5px rgba(255,238,175,.95),inset 0 0 0 11px rgba(168,114,20,.6),inset 0 -10px 18px rgba(140,90,20,.2),0 3px 0 rgba(255,245,210,.6),0 8px 18px rgba(70,40,0,.45);display:grid;place-items:center}
.md img{width:150px;filter:drop-shadow(0 1px 0 rgba(255,255,255,.6))}
.glare{position:absolute;inset:-20%;background:linear-gradient(105deg,rgba(255,255,255,0) 40%,rgba(255,255,255,.75) 48%,rgba(255,236,190,.3) 52%,rgba(255,255,255,0) 60%);mix-blend-mode:overlay;transform:translateX(var(--sx,0px))}
.hot{position:absolute;inset:0;background:radial-gradient(40% 70% at var(--hx,50%) var(--hy,40%),rgba(255,250,230,.4),rgba(255,250,230,0) 70%);mix-blend-mode:soft-light}
.shade{position:absolute;inset:0;background:#2a1600;opacity:var(--dk,0);mix-blend-mode:multiply}
.f-txt{position:absolute;left:268px;top:84px;width:286px}
.k1{font:900 12.5px/1 'FE Inter',Inter,system-ui,sans-serif;letter-spacing:.3em;white-space:nowrap}
.t1{font:400 italic 62px/.9 'FE Serif','Instrument Serif',Georgia,serif;margin:12px 0 14px;letter-spacing:-.01em;white-space:nowrap}
.k2{font:900 13.5px/1.35 'FE Inter',Inter,system-ui,sans-serif;letter-spacing:.17em;white-space:nowrap}
.k3{font:800 11px/1.4 'FE Inter',Inter,system-ui,sans-serif;letter-spacing:.2em;opacity:.8;margin-top:8px;white-space:nowrap}
.stub{position:absolute;top:0;width:200px;height:380px;display:flex;flex-direction:column;align-items:center;justify-content:center}
.stub .n1{font:400 italic 38px/1 'FE Serif','Instrument Serif',Georgia,serif}
.stub .n2{font:900 84px/1 'FE Archivo',Archivo,sans-serif;font-stretch:80%;letter-spacing:-.02em;white-space:nowrap}
.stub .w{font:900 16px/1 'FE Inter',Inter,system-ui,sans-serif;letter-spacing:.22em;margin-top:10px;padding-top:10px;border-top:2px solid rgba(100,62,8,.5)}
.b-txt{position:absolute;left:232px;right:42px;top:44px}
.b-h{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.b-h .t1{font-size:56px;margin:0}
.pr{display:flex;align-items:center;gap:18px;height:76px;border-top:1px solid rgba(100,62,8,.38)}
.pr:first-of-type{margin-top:14px}
.pr .nb{flex:none;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font:900 27px/1 'FE Archivo',Archivo,sans-serif;font-stretch:85%;color:#F6DC8E;text-shadow:0 1px 0 rgba(0,0,0,.35);background:radial-gradient(circle at 40% 30%,#6b4510,#3a2404);box-shadow:inset 0 0 0 2px rgba(246,220,142,.6),0 1px 0 rgba(255,246,214,.7),0 3px 6px rgba(60,34,0,.35)}
.pr .tx{font:900 36px/1.05 'FE Archivo',Archivo,sans-serif;font-stretch:84%;letter-spacing:-.005em;color:rgba(44,25,2,.96);text-shadow:0 1px 0 rgba(255,246,214,.7),0 -1px 0 rgba(40,22,0,.35);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transform-origin:0 50%}
.bstub .lg{width:128px;height:128px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 38% 30%,#fff 0%,#fbf6ec 45%,#ece0c8 100%);box-shadow:inset 0 0 0 4px rgba(255,238,175,.95),inset 0 0 0 8px rgba(168,114,20,.6),0 2px 0 rgba(255,245,210,.6),0 6px 14px rgba(70,40,0,.4)}
.bstub .lg img{width:98px}
.bstub .v{font:900 13px/1.5 'FE Inter',Inter,system-ui,sans-serif;letter-spacing:.26em;text-align:center;margin-top:16px}
@media (prefers-reduced-motion: reduce){.glare{display:none}}`;

  class GoldTicket extends HTMLElement {
    static get observedAttributes() { return ['prize-1', 'prize-2', 'prize-3', 'number', 'background', 'side', 'autoplay', 'tagline', 'label', 'nr-prefix']; }
    constructor() {
      super();
      this.base = (this.getAttribute('assets') || SCRIPT_BASE).replace(/\/?$/, '/');
      loadFonts(this.base);
      const root = this.attachShadow({ mode: 'open' });
      const layer = `<div class="gold"></div><div class="brush"></div>${GUIL}`;
      const lite = `<div class="hot"></div><div class="glare"></div><div class="shade"></div><div class="rim"></div>`;
      const logo = `${this.base}logo.png`;
      const N = 12, T = 8, edges = [...Array(N)].map((_, i) => `<div class="edge" style="transform:translateZ(${(-T / 2 + T * (i + .5) / N).toFixed(2)}px)"></div>`).join('');
      root.innerHTML = `<style>${CSS}</style><div class="view" part="view"><canvas></canvas><div class="shadow"></div>
        <div class="tw"><div class="tkt">${edges}
          <div class="face front">${layer}<div class="fr"></div><div class="fr2"></div><div class="pf" style="left:558px"></div>
            <div class="md"><img src="${logo}" alt="For Effect"></div>
            <div class="f-txt eng"><div class="k1">FOR EFFECT PRESENTEERT</div><div class="t1">Challenge<br>Ticket</div><div class="k2">FOR EFFECT CHALLENGE</div><div class="k3" data-tag>GELDIG VOOR 1 PLEK · INCL. COACHING</div></div>
            <div class="stub eng" style="left:560px"><div class="n1" data-pre>Nº</div><div class="n2" data-nr>001</div><div class="w" data-lbl>JOUW PLEK</div></div>${lite}</div>
          <div class="face back">${layer}<div class="fr"></div><div class="fr2"></div><div class="pf" style="left:198px"></div>
            <div class="stub bstub eng" style="left:0"><div class="lg"><img src="${logo}" alt=""></div><div class="v">FOR EFFECT<br>CHALLENGE</div></div>
            <div class="b-txt eng"><div class="b-h"><div class="k1">TE WINNEN</div><div class="t1">De prijzen</div></div>
              ${[1, 2, 3].map(i => `<div class="pr"><div class="nb">${i}</div><div class="tx" data-p="${i}"></div></div>`).join('')}</div>${lite}</div>
        </div></div></div>`;
      this.$ = s => root.querySelector(s);
      this.faces = [...root.querySelectorAll('.face')];
      this.cv = this.$('canvas'); this.cx = this.cv.getContext('2d');
      let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
      this.dots = [...Array(70)].map(() => ({ x: R(), y: R(), r: .6 + R() * 1.8, a: .01 + R() * .03, b: .01 + R() * .04, n: 1 + Math.floor(R() * 2), m: 1 + Math.floor(R() * 2), k: 1 + Math.floor(R() * 4), p: R() * 6.283 }));
      this.ry = 0; this.rx = 0; this.target = 0; this.vel = 0; this.drag = null; this.lastUser = -1e9; this.t0 = performance.now(); this.side = 'front';
      this.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    connectedCallback() {
      this.update();
      this.ro = new ResizeObserver(() => this.fit()); this.ro.observe(this); this.fit();
      document.fonts && document.fonts.ready.then(() => this.update());   // opnieuw meten zodra de fonts er zijn
      const v = this.$('.view');
      v.addEventListener('pointerdown', e => { if (this.getAttribute('interactive') === 'false') return; this.drag = { x: e.clientX, y: e.clientY, ry: this.ry, moved: 0 }; v.setPointerCapture(e.pointerId); this.start && this.start(); });
      v.addEventListener('pointermove', e => { const d = this.drag; if (!d) return; const dx = e.clientX - d.x; d.moved = Math.max(d.moved, Math.abs(dx)); this.vel = d.ry + dx * .45 - this.ry; this.ry = d.ry + dx * .45; this.target = this.ry; this.rx = clamp(-(e.clientY - d.y) * .08, -14, 14); this.lastUser = performance.now(); });
      v.addEventListener('pointerup', () => { const d = this.drag; if (!d) return; if (d.moved < 6) this.flip(); else this.target = Math.round((this.ry + this.vel * 6) / 180) * 180; this.drag = null; this.lastUser = performance.now(); this.start && this.start(); });
      if (this.getAttribute('paused') !== 'true') {
        // [FE-2] alleen tekenen als het ticket in beeld is en de pagina zichtbaar is
        this.inBeeld = true;
        // [FE-5] de lus draait alleen zolang er echt iets beweegt: slepen, nog uitrollen,
        //   of vanzelf-draaien (autoplay). Staat het ticket stil met autoplay uit, dan stopt
        //   de lus volledig — geen 60×/sec tekenen meer, dus veel minder geheugen/batterij op
        //   zwakke toestellen. start() wordt weer aangeroepen bij slepen, een knop of resize.
        const beweegt = () => !!this.drag || this.autoplay || Math.abs(this.target - this.ry) > 0.05 || Math.abs(this.rx) > 0.05;
        const loop = now => { this.raf = 0; if (!this.isConnected || !this.inBeeld || document.hidden) return; this.tick(now); if (beweegt()) this.raf = requestAnimationFrame(loop); };
        this.start = () => { if (!this.raf && this.isConnected && this.inBeeld && !document.hidden) this.raf = requestAnimationFrame(loop); };
        if ('IntersectionObserver' in window) {
          this.io = new IntersectionObserver(es => { this.inBeeld = es.some(e => e.isIntersecting); if (this.inBeeld) this.start(); }, { rootMargin: '120px' });
          this.io.observe(this);
        }
        this.onVis = () => this.start(); document.addEventListener('visibilitychange', this.onVis);
        this.start();
      }
    }
    disconnectedCallback() { cancelAnimationFrame(this.raf); this.raf = 0; this.ro && this.ro.disconnect(); this.io && this.io.disconnect(); this.onVis && document.removeEventListener('visibilitychange', this.onVis); }
    attributeChangedCallback(n) { if (n === 'side') { const s = this.getAttribute('side'); if (s) this.show(s); } else if (this.faces) this.update(); }
    get autoplay() { return this.getAttribute('autoplay') !== 'false' && !this.getAttribute('side') && !this.reduce; }
    // [FE-6] React 19 zet autoplay als eigenschap (el.autoplay = "false") omdat de getter bestaat;
    //   zonder setter gooit dat een TypeError (wit scherm). De setter schrijft gewoon het attribuut.
    set autoplay(v) { if (v === false || v === 'false') this.setAttribute('autoplay', 'false'); else this.removeAttribute('autoplay'); }
    update() {
      this.$('[data-nr]').textContent = this.getAttribute('number') || '001';
      // [FE-1]
      const tag = this.getAttribute('tagline'), lbl = this.getAttribute('label'), pre = this.getAttribute('nr-prefix');
      this.$('[data-tag]').textContent = tag != null ? tag : 'GELDIG VOOR 1 PLEK · INCL. COACHING';
      this.$('[data-lbl]').textContent = lbl != null ? lbl : 'JOUW PLEK';
      const p = this.$('[data-pre]'); p.textContent = pre != null ? pre : 'Nº'; p.style.display = pre === '' ? 'none' : '';
      // lange prijs → lettergrootte krimpt mee (36 → min. 20 px); pas daarna puntjes
      [1, 2, 3].forEach(i => { const e = this.$(`[data-p="${i}"]`); e.textContent = (this.getAttribute('prize-' + i) || '').trim() || '—'; e.style.fontSize = ''; const w = e.scrollWidth, max = 410; e.style.fontSize = w > max ? Math.max(20, 36 * max / w).toFixed(1) + 'px' : ''; });
      this.cv.style.display = this.getAttribute('background') === 'stage' ? 'block' : 'none';
    }
    fit() { const r = this.getBoundingClientRect(); const k = Math.min((r.width - 24) / 790, (r.height - 24) / 430); this.$('.tw').style.transform = `scale(${Math.max(.05, k).toFixed(4)})`; this.update(); this.start && this.start(); }
    show(side) { const cur = ((this.ry % 360) + 360) % 360, back = side === 'back'; this.target = this.ry - cur + (back ? 180 : (cur > 180 ? 360 : 0)); this.lastUser = performance.now(); this.start && this.start(); }
    flip() { const cur = ((this.ry % 360) + 360) % 360; this.show(cur < 90 || cur > 270 ? 'back' : 'front'); }
    autoAngle(t) { const u = ((t % LOOP) + LOOP) % LOOP / LOOP * 2, half = Math.floor(u), f = u - half, hold = .72; return (half + (f < hold ? 0 : ease((f - hold) / (1 - hold)))) * 180; }
    // één vast beeld op tijd t (seconden) — handig voor video of screenshots
    renderAt(t) { this.ry = this.autoAngle(t); this.rx = 0; this.paint(t, true); }
    tick(now) {
      const t = (now - this.t0) / 1000;
      if (!this.drag) {
        if (this.autoplay && now - this.lastUser > 2500) { const a = this.autoAngle(t), base = Math.round(this.ry / 360) * 360; let tg = base + a; if (Math.abs(tg - this.ry) > 200) tg -= Math.sign(tg - this.ry) * 360; this.target = tg; }
        this.ry += (this.target - this.ry) * .12; this.rx += (0 - this.rx) * .08;
        // [FE-5] met autoplay uit: netjes op de eindhoek landen zodra we er bijna zijn,
        //   zodat de zachte staart de tekenlus niet onnodig lang aan houdt.
        if (!this.autoplay) { if (Math.abs(this.target - this.ry) < .4) this.ry = this.target; if (Math.abs(this.rx) < .3) this.rx = 0; }
      }
      this.paint(t, this.autoplay);
    }
    paint(t, sway) {
      const swayY = sway && !this.reduce ? Math.sin(W * t + .3) * 6 : 0, swayX = sway && !this.reduce ? Math.sin(W * 2 * t) * 4 : 0;
      const a = this.ry + swayY, rad = a * Math.PI / 180, c = Math.cos(rad), rx = this.rx + swayX + 2;
      this.$('.tkt').style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${a.toFixed(2)}deg) rotateZ(${(-3 + Math.sin(W * t) * 1.2).toFixed(2)}deg)`;
      this.faces.forEach((f, i) => { const facing = i ? -c : c, s = Math.sin(rad) * (i ? -1 : 1);
        f.style.setProperty('--gx', (50 + s * 55 + rx * 1.5).toFixed(1) + '%'); f.style.setProperty('--sx', (s * -700).toFixed(0) + 'px');
        f.style.setProperty('--hx', (50 + s * 40).toFixed(1) + '%'); f.style.setProperty('--hy', (40 - rx * 2).toFixed(1) + '%'); f.style.setProperty('--dk', (clamp(1 - facing, 0, 1) * .55).toFixed(3)); });
      this.$('.shadow').style.transform = `translateX(-50%) scaleX(${(.55 + .45 * Math.abs(c)).toFixed(3)})`;
      const side = (((a % 360) + 360) % 360) > 90 && (((a % 360) + 360) % 360) < 270 ? 'back' : 'front';
      if (side !== this.side) { this.side = side; this.dispatchEvent(new CustomEvent('sidechange', { detail: { side } })); }
      if (this.getAttribute('background') === 'stage') this.dust(t);
    }
    // zwevende gouden balletjes: elke beweging is periodiek met de loop, dus ook naadloos
    dust(t) {
      const cv = this.cv, dpr = window.devicePixelRatio || 1, cx = this.cx;
      // [FE-3] alleen opnieuw opzetten bij een andere maat; anders gewoon leegmaken
      const Wd = Math.round(cv.clientWidth * dpr), Hd = Math.round(cv.clientHeight * dpr);
      const zelfde = cv.width === Wd && cv.height === Hd;
      // [FE-4] minder beweging: goudstof op één vast moment, één keer tekenen
      if (this.reduce) { if (zelfde && this.stilGetekend) return; this.stilGetekend = true; t = 0; }
      if (!zelfde) { cv.width = Wd; cv.height = Hd; } else cx.clearRect(0, 0, Wd, Hd);
      cx.globalCompositeOperation = 'lighter';
      for (const d of this.dots) {
        const x = (d.x + Math.sin(W * d.n * t + d.p) * d.a) * Wd, y = (d.y + Math.cos(W * d.m * t + d.p) * d.b) * Hd, al = .28 + .3 * Math.sin(W * d.k * t + d.p * 3), r = d.r * dpr * 3;
        const g = cx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,226,160,${al.toFixed(3)})`); g.addColorStop(1, 'rgba(255,200,90,0)');
        cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, 6.283); cx.fill();
      }
    }
  }
  if (!customElements.get('fe-gold-ticket')) customElements.define('fe-gold-ticket', GoldTicket);
  window.FE_GOLD_TICKET_LOOP = LOOP;
})();
