
/* =====================================================================
   SETTINGS
   Paste your Calendly or Notion Calendar booking link between the quotes,
   e.g. 'https://calendly.com/your-name/intro'. While it is empty, the
   "Set up a meeting" buttons scroll to the contact section instead.
   ===================================================================== */
const MEETING_URL = 'https://calendar.notion.so/meet/nodaladmin/i9k34zgl';

/* Studio section (Founders, Partners, Advisers, Clients).
   Hidden for now. Change false to true to show it on the home page,
   together with its "Studio" links in the menu and footer. */
const SHOW_STUDIO = false;

class App {
  constructor() {
    this.state = { scenario: 'customer', step: 0, flowOn: true, tick: 0, node: 0, sysOn: true };
    this.off = []; this.vis = { flow: false, sys: false };
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  get isLight() { return document.documentElement.classList.contains('light'); }
  S() { return this.state; }
  setState(p) {
    const a = Object.assign({}, this.state); Object.assign(this.state, p); this.render();
    const s = this.state;
    if (a.step !== s.step || a.scenario !== s.scenario || a.flowOn !== s.flowOn || a.node !== s.node || a.sysOn !== s.sysOn || a.tick !== s.tick) this.sched();
  }
  data() {
    return {
      scen: {
        customer: { title: 'Customer conversations', desc: 'Follow a WhatsApp enquiry from first message to booking or handoff.', steps: [['Input', 'A customer sends a WhatsApp enquiry.'], ['Understand', 'An agent identifies the request and checks approved information.'], ['Act', 'The system replies or starts a booking workflow.'], ['Human oversight', 'Exceptions reach a person with the conversation context.']] },
        operations: { title: 'Internal operations', desc: 'See how an incoming document moves through a workflow.', steps: [['Input', 'A supplier invoice is received.'], ['Understand', 'Key fields are extracted and checked against rules.'], ['Act', 'Verified details are prepared for the finance system.'], ['Human oversight', 'Unclear or mismatched items are flagged for review.']] },
        knowledge: { title: 'Organizational knowledge', desc: 'See how an employee finds an answer without searching scattered folders.', steps: [['Input', 'A team member asks a policy question.'], ['Understand', 'Approved documents are retrieved for relevant context.'], ['Act', 'A grounded response points back to the source.'], ['Human oversight', 'Sensitive or unresolved cases follow an escalation path.']] }
      },
      comp: [
        ['01 / 06', 'Intake', 'A customer message, document, form, or event enters through a defined channel.', 'var(--blue)'],
        ['02 / 06', 'Orchestration', 'The workflow routes a request to the correct process, with clear rules for what happens next.', 'var(--violet)'],
        ['03 / 06', 'Trusted context', 'Relevant approved data and instructions are retrieved before any decision is made.', 'var(--cyan)'],
        ['04 / 06', 'Action', 'The system carries out a permitted task, such as creating a booking or preparing a response.', 'var(--mint)'],
        ['05 / 06', 'Human oversight', 'Uncertain, sensitive, or exceptional cases follow a clear route to a responsible person.', 'var(--amber)'],
        ['06 / 06', 'Observability', 'Outcomes and exceptions are logged so people can understand and improve the process.', 'var(--rose)']
      ]
    };
  }

  render() {
    const s = this.state, d = this.data(), sc = d.scen[s.scenario], c = d.comp[s.node], $ = (id) => document.getElementById(id);
    const keys = ['customer', 'operations', 'knowledge'], cls = (i) => (i === s.step ? 'on' : (i < s.step ? 'done' : ''));
    document.querySelectorAll('[data-tab]').forEach((b) => { const on = keys[+b.dataset.tab] === s.scenario; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
    $('scTitle').textContent = sc.title; $('scDesc').textContent = sc.desc;
    document.querySelectorAll('[data-fc],[data-tn]').forEach((el) => { const i = +(el.dataset.fc || el.dataset.tn); el.classList.remove('on', 'done'); const k = cls(i); if (k) el.classList.add(k); });
    document.querySelectorAll('[data-fc]').forEach((el) => { if (+el.dataset.fc === s.step) el.setAttribute('aria-current', 'step'); else el.removeAttribute('aria-current'); });
    document.querySelectorAll('[data-l]').forEach((el) => { el.textContent = sc.steps[+el.dataset.l][0]; });
    document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = sc.steps[+el.dataset.t][1]; });
    $('trackFill').style.width = (s.step / 3 * 100) + '%'; $('stepNo').textContent = s.step + 1;
    $('tbar').className = (s.tick % 2 ? 'a' : 'b') + (s.flowOn ? '' : ' off');
    $('flowBtn').textContent = s.flowOn ? 'Pause' : 'Play ▷'; $('flowBtn').setAttribute('aria-label', (s.flowOn ? 'Pause' : 'Play') + ' workflow animation');
    $('sysIdx').textContent = c[0]; $('sysName').textContent = c[1]; $('sysDesc').textContent = c[2];
    $('readout').style.setProperty('--ac', c[3]); $('stage').style.setProperty('--ac', c[3]);
    $('sysBtn').textContent = s.sysOn ? 'Pause' : 'Play';
    document.querySelectorAll('[data-node]').forEach((b) => { const on = +b.dataset.node === s.node; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
  }
  init() {
    const r = document.getElementById('root'), $ = (id) => document.getElementById(id);
    if (SHOW_STUDIO) document.querySelectorAll('[data-studio]').forEach((el) => { el.hidden = false; });
    // reveal on scroll
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    r.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
    // run demos only while visible
    const vio = new IntersectionObserver((es) => es.forEach((e) => {
      const k = e.target.getAttribute('data-vis'), was = this.vis[k]; this.vis[k] = e.isIntersecting;
      if (e.isIntersecting && !was) { if (k === 'flow') this.setState({ tick: this.state.tick + 1 }); this.sched(); }
    }), { threshold: 0.25 });
    r.querySelectorAll('[data-vis]').forEach((el) => vio.observe(el));
    document.addEventListener('visibilitychange', () => this.sched());
    // cursor glow + scroll progress
    const glow = r.querySelector('[data-glow]'), prog = r.querySelector('[data-progress]'); let gx = 0, gy = 0, graf = 0;
    if (!this.reduce) window.addEventListener('pointermove', (e) => { gx = e.clientX; gy = e.clientY; if (!graf) graf = requestAnimationFrame(() => { graf = 0; glow.style.transform = 'translate(' + (gx - 300) + 'px,' + (gy - 300) + 'px)'; glow.style.opacity = '1'; }); }, { passive: true });
    const onScroll = () => { const max = document.documentElement.scrollHeight - window.innerHeight; prog.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')'; };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    // canvases
    this.hero(r.querySelector('[data-hero-canvas]'), r.querySelector('[data-hero]'), r.querySelector('[data-readout]'));
    this.diagram(r.querySelector('[data-sys-canvas]'));
    this.mark(r.querySelector('[data-mark]'));
    // workflow controls
    const tabs = [...document.querySelectorAll('[data-tab]')], keys = ['customer', 'operations', 'knowledge'];
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => this.setState({ scenario: keys[i], step: 0, tick: this.state.tick + 1 }));
      t.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const n = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length; tabs[n].focus(); tabs[n].click(); } });
    });
    $('flowBtn').addEventListener('click', () => this.setState({ flowOn: !this.state.flowOn, tick: this.state.tick + 1 }));
    $('nextBtn').addEventListener('click', () => this.setState({ flowOn: false, step: (this.state.step + 1) % 4 }));
    $('sysBtn').addEventListener('click', () => this.setState({ sysOn: !this.state.sysOn }));
    document.querySelectorAll('[data-node]').forEach((b) => b.addEventListener('click', () => this.setState({ node: +b.dataset.node, sysOn: false })));
    // cursor spotlight on cards
    document.querySelectorAll('[data-spot]').forEach((el) => el.addEventListener('mousemove', (e) => { const b = el.getBoundingClientRect(); el.style.setProperty('--mx', (e.clientX - b.left) + 'px'); el.style.setProperty('--my', (e.clientY - b.top) + 'px'); }));
    // theme
    setupTheme();
    // mobile menu
    const burger = $('burger'), mm = $('mmenu');
    const setMenu = (open) => { mm.hidden = !open; burger.setAttribute('aria-expanded', String(open)); burger.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); };
    burger.addEventListener('click', () => setMenu(mm.hidden));
    document.querySelectorAll('[data-close-menu]').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    // "Let's talk" form (preview only: nothing is sent)
    const modal = $('modal'), form = $('briefForm'); let prior = null;
    const show = (done) => { $('formView').hidden = done; $('doneView').hidden = !done; modal.querySelector('[role=dialog]').setAttribute('aria-labelledby', done ? 'doneHeading' : 'briefHeading'); };
    const open = () => { prior = document.activeElement; setMenu(false); show(false); modal.hidden = false; document.body.style.overflow = 'hidden'; setTimeout(() => form.querySelector('input').focus(), 30); };
    const close = () => { modal.hidden = true; document.body.style.overflow = ''; if (prior) prior.focus(); };
    document.querySelectorAll('[data-open-brief]').forEach((b) => b.addEventListener('click', open));
    document.querySelectorAll('[data-close-brief]').forEach((b) => b.addEventListener('click', close));
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.addEventListener('keydown', (e) => {
      if (modal.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { const f = [...modal.querySelectorAll('button,input,textarea,a[href]')].filter((el) => el.getClientRects().length); if (!f.length) return; const first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
    });
    form.addEventListener('submit', (e) => { e.preventDefault(); form.reset(); show(true); $('doneHeading').focus(); });
    // meeting links
    document.querySelectorAll('[data-meet]').forEach((a) => {
      if (MEETING_URL) { a.href = MEETING_URL; a.target = '_blank'; a.rel = 'noopener'; }
      else a.addEventListener('click', () => { if (!modal.hidden) close(); });
    });
    this.render(); this.sched();
  }
  sched() {
    clearTimeout(this.tf); clearTimeout(this.ts);
    if (this.reduce || !this.vis) return;
    const s = this.S();
    if (s.flowOn && this.vis.flow && !document.hidden) this.tf = setTimeout(() => this.setState({ step: (this.S().step + 1) % 4, tick: this.S().tick + 1 }), 2000);
    if (s.sysOn && this.vis.sys && !document.hidden) this.ts = setTimeout(() => this.setState({ node: (this.S().node + 1) % 6 }), 2500);
  }

  loop(cv, draw) {
    const me = this; let run = false, raf = 0, last = 0;
    const tickf = (now) => { if (!run) return; const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; draw(dt, now / 1000); raf = requestAnimationFrame(tickf); };
    const start = () => { if (run || me.reduce) return; run = true; last = performance.now(); raf = requestAnimationFrame(tickf); };
    const stop = () => { run = false; cancelAnimationFrame(raf); };
    let seen = false;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; seen && !document.hidden ? start() : stop(); });
    io.observe(cv);
    const v = () => (document.hidden ? stop() : seen && start());
    document.addEventListener('visibilitychange', v);
    this.off.push(() => { stop(); io.disconnect(); document.removeEventListener('visibilitychange', v); });
  }
  fit(cv, max) {
    const b = cv.getBoundingClientRect(), D = Math.min(window.devicePixelRatio || 1, max || 2);
    cv.width = Math.max(1, Math.round(b.width * D)); cv.height = Math.max(1, Math.round(b.height * D));
    return { W: b.width, H: b.height, D };
  }
  watch(cv, fn) {
    if (!window.ResizeObserver) { fn(); return; }
    const ro = new ResizeObserver(() => fn()); ro.observe(cv); this.off.push(() => ro.disconnect());
  }

  hero(cv, area, readout) {
    const ctx = cv.getContext('2d'); if (!ctx) return;
    const PD = [[163, 184, 217], [152, 198, 209], [143, 199, 181], [163, 184, 217], [185, 171, 214], [212, 165, 184]], PL = [[58, 95, 153], [47, 104, 120], [47, 107, 93], [58, 95, 153], [102, 81, 143], [138, 77, 99]];
    let pal = PD, lastL = false; const me = this;
    const mix = (f) => { f = Math.max(0, Math.min(0.9999, f)) * (pal.length - 1); const i = Math.floor(f), k = f - i, a = pal[i], b = pal[i + 1]; return [Math.round(a[0] + (b[0] - a[0]) * k), Math.round(a[1] + (b[1] - a[1]) * k), Math.round(a[2] + (b[2] - a[2]) * k)]; };
    const COLS = 150, ROWS = 44; let colC = [];
    const paint = () => { colC = []; for (let c = 0; c < COLS; c++) colC.push('rgb(' + mix(c / (COLS - 1)).join(',') + ')'); nodes.forEach((n) => { n.c = mix(n.f).join(','); }); };
    let W = 0, H = 0, D = 1, nodes = [], pulses = [], mx = -9999, my = -9999, tx = -9999, ty = -9999, T = 0;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    paint();
    const size = () => {
      const f = this.fit(cv, 1.75); W = f.W; H = f.H; D = f.D;
      const n = Math.round(Math.max(28, Math.min(90, W * H / 13000)));
      nodes = [];
      for (let i = 0; i < n; i++) { const f0 = Math.random(); nodes.push({ f: f0, x: W * (0.25 + Math.random() * 0.75), y: Math.random() * H * 0.62, vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22, c: mix(f0).join(','), r: Math.random() * 1.4 + 0.8 }); }
      draw(0, T);
    };
    const move = (e) => { const b = cv.getBoundingClientRect(); tx = e.clientX - b.left; ty = e.clientY - b.top; if (mx < -1000) { mx = tx; my = ty; } };
    const leave = () => { tx = ty = mx = my = -9999; };
    if (area && !this.reduce) { area.addEventListener('pointermove', move); area.addEventListener('pointerdown', move); area.addEventListener('pointerleave', leave); this.off.push(() => { area.removeEventListener('pointermove', move); area.removeEventListener('pointerdown', move); area.removeEventListener('pointerleave', leave); }); }
    const draw = (dt, t) => {
      T = t;
      if (!!me.isLight !== lastL) { lastL = !!me.isLight; pal = lastL ? PL : PD; paint(); }
      if (mx > -1000) { mx += (tx - mx) * 0.12; my += (ty - my) * 0.12; }
      if (readout && W) {
        let rx = null, ry = null;
        if (mx > -1000) { rx = mx; ry = my; } else if (coarse) { rx = W * (0.5 + 0.34 * Math.sin(t * 0.21)); ry = H * (0.46 + 0.26 * Math.sin(t * 0.29 + 1.3)); }
        if (rx !== null) readout.textContent = 'X ' + Math.max(0, Math.min(1, rx / W)).toFixed(3) + ' · Y ' + Math.max(0, Math.min(1, ry / H)).toFixed(3);
      }
      ctx.setTransform(D, 0, 0, D, 0, 0); ctx.clearRect(0, 0, W, H);
      const horizon = H * 0.5, base = H * 0.46, amp = H * 0.09;
      for (let c = 0; c < COLS; c++) {
        const x = (c / (COLS - 1)) * 2 - 1, X = x * 1.9, edge = 1 - Math.pow(Math.abs(x), 8);
        ctx.fillStyle = colC[c];
        for (let r = 0; r < ROWS; r++) {
          const z = r / (ROWS - 1), dep = 1 + z * 2.4;
          const hgt = Math.sin(X * 2.1 + t * 0.55 + z * 3.4) * 0.55 + Math.sin(X * 5.3 - t * 0.8 + z * 1.7) * 0.2 + Math.cos(z * 7.5 - t * 0.45 + X) * 0.25;
          let sx = W / 2 + X * W * 0.42 / dep, sy = horizon + (base - hgt * amp) / dep;
          let a = (1 - z * 0.78) * edge * (0.5 + hgt * 0.3);
          const dx = sx - mx, dy = sy - my, d2 = dx * dx + dy * dy;
          if (d2 < 36000) { const k = 1 - Math.sqrt(d2) / 190; sy -= k * k * 40; sx += dx / 190 * k * 16; a = Math.min(1, a + k * 0.9); }
          if (a <= 0.03) continue;
          ctx.globalAlpha = a; const s = 1.9 / dep + 0.35; ctx.fillRect(sx - s / 2, sy - s / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1; if (n.y < 0 || n.y > H * 0.66) n.vy *= -1;
        const dx = n.x - mx, dy = n.y - my, d = Math.hypot(dx, dy);
        if (d < 130 && d > 0.1) { n.x += dx / d * 0.7; n.y += dy / d * 0.7; }
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
          if (d2 < 17000) { ctx.strokeStyle = 'rgba(' + a.c + ',' + ((1 - d2 / 17000) * 0.3).toFixed(3) + ')'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const dx = a.x - mx, dy = a.y - my, d2 = dx * dx + dy * dy;
        if (d2 < 52000) { ctx.strokeStyle = 'rgba(' + a.c + ',' + ((1 - d2 / 52000) * 0.65).toFixed(3) + ')'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mx, my); ctx.stroke(); }
      }
      if (dt > 0 && Math.random() < dt * 4 && nodes.length > 1) {
        const a = nodes[Math.floor(Math.random() * nodes.length)]; let best = null, bd = 17000;
        for (const b of nodes) { if (b === a) continue; const d2 = (a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y); if (d2 < bd) { bd = d2; best = b; } }
        if (best) pulses.push({ a: a, b: best, t: 0 });
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i]; p.t += dt * 1.3;
        if (p.t >= 1) { pulses.splice(i, 1); continue; }
        const x = p.a.x + (p.b.x - p.a.x) * p.t, y = p.a.y + (p.b.y - p.a.y) * p.t;
        ctx.fillStyle = 'rgb(' + p.a.c + ')'; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.arc(x, y, 2, 0, 6.2832); ctx.fill();
      }
      ctx.shadowBlur = 0;
      for (const n of nodes) { ctx.fillStyle = 'rgba(' + n.c + ',.95)'; ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 6.2832); ctx.fill(); }
      if (mx > -1000) {
        ctx.strokeStyle = (lastL ? 'rgba(13,18,32,.45)' : 'rgba(238,241,247,.45)'); ctx.beginPath(); ctx.arc(mx, my, 18 + Math.sin(t * 3) * 2, 0, 6.2832); ctx.stroke();
        ctx.strokeStyle = lastL ? 'rgba(47,104,120,.7)' : 'rgba(152,198,209,.39)'; ctx.beginPath(); ctx.arc(mx, my, 28, t * 2, t * 2 + 1.2); ctx.stroke(); ctx.beginPath(); ctx.arc(mx, my, 28, t * 2 + 3.14, t * 2 + 4.34); ctx.stroke();
      }
    };
    this.watch(cv, size); size();
    this.loop(cv, draw);
  }

  diagram(cv) {
    const ctx = cv.getContext('2d'); if (!ctx) return;
    const me = this;
    const P = { intake: [0.11875, 0.5], orchestrate: [0.32, 0.5], context: [0.50625, 0.19], action: [0.715, 0.5], review: [0.50625, 0.81], measure: [0.89375, 0.5] };
    const PM = { intake: [0.5, 0.09], orchestrate: [0.5, 0.3], context: [0.2, 0.52], review: [0.8, 0.52], action: [0.5, 0.73], measure: [0.5, 0.92] };
    let mob = false;
    const order = ['intake', 'orchestrate', 'context', 'action', 'review', 'measure'];
    const AC = { intake: '163,184,217', orchestrate: '185,171,214', context: '152,198,209', action: '143,199,181', review: '217,191,149', measure: '212,165,184' };
    const ACL = { intake: '58,95,153', orchestrate: '102,81,143', context: '47,104,120', action: '47,107,93', review: '125,90,43', measure: '138,77,99' };
    const L = [['intake', 'orchestrate'], ['orchestrate', 'context'], ['context', 'action'], ['orchestrate', 'review'], ['review', 'action'], ['action', 'measure']];
    let W = 0, H = 0, D = 1, T = 0;
    const size = () => { mob = window.matchMedia('(max-width: 600px)').matches; const f = this.fit(cv, 2); W = f.W; H = f.H; D = f.D; draw(0, T); };
    const draw = (dt, t) => {
      T = t;
      const lt = !!me.isLight, act = order[me.S().node], col = (lt ? ACL : AC)[act], Q = mob ? PM : P;
      ctx.setTransform(D, 0, 0, D, 0, 0); ctx.clearRect(0, 0, W, H);
      ctx.lineCap = 'round';
      L.forEach((l, li) => {
        const a = Q[l[0]], b = Q[l[1]], x1 = a[0] * W, y1 = a[1] * H, x2 = b[0] * W, y2 = b[1] * H;
        const lit = l[0] === act || l[1] === act;
        ctx.setLineDash(lit ? [6, 6] : [4, 6]); ctx.lineDashOffset = -t * (lit ? 40 : 14);
        ctx.lineWidth = lit ? 1.5 : 1.1;
        ctx.strokeStyle = lit ? 'rgba(' + col + ',.6)' : (lt ? 'rgba(13,18,32,.28)' : 'rgba(255,255,255,.26)');
        ctx.shadowColor = lit ? 'rgba(' + col + ',.4)' : 'transparent'; ctx.shadowBlur = lit ? 4 : 0;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        ctx.setLineDash([]); ctx.shadowBlur = 0;
        const n = lit ? 2 : 2, sp = lit ? 0.32 : 0.18;
        for (let k = 0; k < n; k++) {
          const p = (t * sp + k / n + li * 0.13) % 1, x = x1 + (x2 - x1) * p, y = y1 + (y2 - y1) * p;
          if (lit) {
            const g = ctx.createRadialGradient(x, y, 0, x, y, 7); g.addColorStop(0, 'rgba(' + col + ',.4)'); g.addColorStop(1, 'rgba(' + col + ',0)');
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 7, 0, 6.2832); ctx.fill();
            ctx.fillStyle = 'rgba(' + col + ',.9)'; ctx.beginPath(); ctx.arc(x, y, 1.9, 0, 6.2832); ctx.fill();
          } else { ctx.fillStyle = (lt ? 'rgba(13,18,32,.32)' : 'rgba(214,222,240,.4)'); ctx.beginPath(); ctx.arc(x, y, 1.6, 0, 6.2832); ctx.fill(); }
        }
      });
      const c = Q[act], cx = c[0] * W, cy = c[1] * H, rr = 46 + ((t * 40) % 50);
      ctx.strokeStyle = 'rgba(' + col + ',' + Math.max(0, 0.22 - (rr - 46) / 230).toFixed(3) + ')'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 6.2832); ctx.stroke();
    };
    this.watch(cv, size); size();
    this.loop(cv, draw);
  }

  mark(c) {
    const k = c.getContext('2d'); if (!k) return;
    const SEG = [[-1, -0.875], [1, -0.625], [-0.75, 1]], R = 0.27, BW = 0.15, DEP = 0.3;
    const circ = (r, n) => { n = n || 72; const o = []; for (let i = 0; i < n; i++) o.push([Math.cos(i / n * 6.2832) * r, Math.sin(i / n * 6.2832) * r]); return o; };
    const bars = SEG.map(([px, py]) => { const L = Math.hypot(px, py), ux = px / L, uy = py / L, nx = -uy * BW / 2, ny = ux * BW / 2, qx = ux * (R + 0.07), qy = uy * (R + 0.07); return { p: [px, py], q: [qx, qy], c: [[px + nx, py + ny], [qx + nx, qy + ny], [qx - nx, qy - ny], [px - nx, py - ny]] }; });
    const CD = ['163,184,217', '143,199,181', '185,171,214'], CLt = ['58,95,153', '47,107,93', '102,81,143'], me = this;
    let colors = CD;
    const tint = (i, a) => 'rgba(' + colors[i] + ',' + a + ')';
    let W = 0, H = 0, D = 1, C = { x: 0, y: 0 }, S = 1, dots = [], rings = [], tilt = 0, target = 0, acc = 0, T = 0;
    const P = (x, y, z, th) => { const cs = Math.cos(th), sn = Math.sin(th), X = x * cs + z * sn, Z = -x * sn + z * cs, ph = 0.34; return [C.x + X * S, C.y + (y * Math.cos(ph) + Z * Math.sin(ph)) * S]; };
    const poly = (pts, z, th) => { k.beginPath(); pts.forEach(([x, y], i) => { const [sx, sy] = P(x, y, z, th); i ? k.lineTo(sx, sy) : k.moveTo(sx, sy); }); k.closePath(); k.stroke(); };
    const edge = (p, th) => { const [a, b] = P(p[0], p[1], 0, th), [c2, d] = P(p[0], p[1], DEP, th); k.beginPath(); k.moveTo(a, b); k.lineTo(c2, d); k.stroke(); };
    const pm = (e) => { const b = c.getBoundingClientRect(); target = ((e.clientX - b.left) / b.width - 0.5) * 0.9; };
    const pl = () => { target = 0; };
    c.addEventListener('pointermove', pm); c.addEventListener('pointerleave', pl);
    this.off.push(() => { c.removeEventListener('pointermove', pm); c.removeEventListener('pointerleave', pl); });
    const draw = (dt, now) => {
      T = now; colors = me.isLight ? CLt : CD;
      acc += dt * 0.6; while (acc > 1) { acc--; dots.push({ b: Math.floor(Math.random() * 3), t: 0 }); }
      tilt += (target - tilt) * 0.07;
      const th = -0.6 + tilt + Math.sin(now / 3) * 0.35;
      k.setTransform(D, 0, 0, D, 0, 0); k.clearRect(0, 0, W, H); k.lineWidth = 1; k.lineJoin = 'round';
      bars.forEach((b, i) => { k.strokeStyle = tint(i, 0.37); poly(b.c, DEP, th); }); k.strokeStyle = tint(2, 0.42); poly(circ(R), DEP, th);
      bars.forEach((b, i) => { k.strokeStyle = tint(i, 0.55); b.c.forEach((p) => edge(p, th)); });
      bars.forEach((b, i) => { k.strokeStyle = tint(i, 1); k.fillStyle = tint(i, 0.1); poly(b.c, 0, th); k.fill(); });
      k.strokeStyle = tint(0, 1); poly(circ(R), 0, th); k.strokeStyle = tint(1, 0.85); poly(circ(R * 0.62), 0, th);
      k.fillStyle = me.isLight ? '#0d1220' : '#fff'; k.beginPath(); circ(R * 0.36, 48).forEach(([x, y], i) => { const [sx, sy] = P(x, y, 0, th); i ? k.lineTo(sx, sy) : k.moveTo(sx, sy); }); k.closePath(); k.fill();
      for (let i = rings.length - 1; i >= 0; i--) { const r = rings[i]; r.k += dt * 0.9; r.a -= dt * 1.1; if (r.a <= 0) { rings.splice(i, 1); continue; } k.strokeStyle = tint(r.b, r.a); poly(circ(R * r.k), 0, th); }
      for (let i = dots.length - 1; i >= 0; i--) { const d = dots[i]; d.t += dt * 0.5; if (d.t >= 1) { dots.splice(i, 1); rings.push({ k: 1, a: 0.75, b: d.b }); continue; } const b = bars[d.b], [sx, sy] = P(b.p[0] + (b.q[0] - b.p[0]) * d.t, b.p[1] + (b.q[1] - b.p[1]) * d.t, 0, th); k.fillStyle = tint(d.b, 1); k.shadowColor = tint(d.b, 1); k.shadowBlur = 10; k.beginPath(); k.arc(sx, sy, 2.4, 0, 6.2832); k.fill(); k.shadowBlur = 0; }
    };
    const size = () => { const f = this.fit(c, 2); W = f.W; H = f.H; D = f.D; C = { x: W / 2, y: H / 2 }; S = Math.min(W, H) * 0.42; draw(0, T); };
    this.watch(c, size); size();
    this.loop(c, draw);
  }
}

function setupTheme() {
  const btn = document.getElementById('themeBtn'), html = document.documentElement;
  const sync = () => {
    const l = html.classList.contains('light'), t = l ? 'Switch to dark mode' : 'Switch to light mode';
    document.querySelectorAll('#themeBtn,#themeBtnM').forEach((b) => { b.setAttribute('aria-label', t); b.title = t; });
    document.querySelectorAll('[data-theme-lbl]').forEach((el) => { el.textContent = l ? 'Dark mode' : 'Light mode'; });
  };
  document.querySelectorAll('#themeBtn,#themeBtnM').forEach((b) => b.addEventListener('click', () => { const l = html.classList.toggle('light'); try { localStorage.setItem('np-theme', l ? 'light' : 'dark'); } catch (e) {} sync(); }));
  sync();
}

new App().init();

