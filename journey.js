'use strict';
// رحلة الجامع: من البحث عن الشجرة المصابة إلى فرز العود. المعلومات من دونوفان وبوري 2004 وباولي 2001 وتقرير TRAFFIC.
(function () {
  const root = document.getElementById('jr'); if (!root) return;
  const NS = 'http://www.w3.org/2000/svg';
  const S = (t, a = {}, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.append(e); return e; };
  const H = (html) => { const d = document.createElement('div'); d.innerHTML = html; return d; };
  const SIGN = { holes: tr('ثقوب حشرات صغيرة في الجذع'), rootholes: tr('ثقوب حشرات عند الجذور'), knot: tr('عقدة وانتفاخ في الجذع'), bark: tr('لحاء متساقط'), leaves: tr('ورق متساقط بكثرة تحتها'), palm: tr('نخلة «نييفونغ» الشوكية بجوارها') };
  // ثلاث من ست فيها عود، كما وجدت دراسة غونونغ بالونغ (نحو النصف).
  const TREES = [
    { s: ['holes', 'knot'], oud: 2, hollow: true, where: 'trunk' },
    { s: [], oud: 0, hollow: false },
    { s: ['bark', 'leaves'], oud: 1, hollow: true, where: 'trunk' },
    { s: ['palm'], oud: 0, hollow: false },
    { s: ['rootholes', 'leaves'], oud: 2, hollow: false, where: 'root' },
    { s: ['knot'], oud: 0, hollow: false }
  ];
  let st;
  const reset = () => { st = { step: 0, sel: null, cuts: 5, tested: {}, thumped: {}, got: [], felled: 0, sort: null }; };
  reset();

  const CAP = `<span class="jr-cap">${tr('صورة مولّدة للإيضاح')}</span>`;
  function parallax(sc) {
    const set = (x, y) => { sc.style.setProperty('--px', x); sc.style.setProperty('--py', y); };
    sc.addEventListener('pointermove', e => { const r = sc.getBoundingClientRect(); set(((e.clientX - r.left) / r.width - .5).toFixed(3), ((e.clientY - r.top) / r.height - .5).toFixed(3)); });
    sc.addEventListener('pointerleave', () => set(0, 0));
  }
  const STEPS = [tr('الغابة'), tr('الاستخراج'), tr('الفرز'), tr('الحصيلة')];
  function frame(body) {
    root.innerHTML = `<ol class="jr-steps">${STEPS.map((s, i) => `<li class="${i === st.step ? 'on' : i < st.step ? 'done' : ''}">${s}</li>`).join('')}</ol>`;
    root.append(body);
  }

  // ───── 1. الغابة ─────
  function forest() {
    const w = H(`<div class="jr-grid"><div class="jr-scene"></div><div class="jr-card" aria-live="polite"></div></div>`).firstChild;
    const scene = w.firstChild, card = w.lastChild;
    const svg = S('svg', { viewBox: '0 0 600 360', role: 'group', 'aria-label': tr('غابة فيها ست أشجار عود') });
    const defs = S('defs', {}, svg), g = S('linearGradient', { id: 'jrGr', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    S('stop', { offset: 0, 'stop-color': '#060a08', 'stop-opacity': 0 }, g); S('stop', { offset: 1, 'stop-color': '#060a08', 'stop-opacity': .85 }, g);
    S('rect', { y: 230, width: 600, height: 130, fill: 'url(#jrGr)' }, svg);
    const xs = [70, 165, 262, 355, 448, 540], ys = [292, 278, 274, 266, 258, 272];
    TREES.forEach((t, i) => {
      const x = xs[i], y = ys[i], gT = S('g', { class: 'jr-tree', tabindex: 0, role: 'button', 'aria-label': tr('الشجرة {0}', i + 1) }, svg);
      if (t.s.includes('palm')) { for (let k = -3; k <= 3; k++) S('path', { d: `M${x + 34},${y - 70} q${k * 9},${-22 - Math.abs(k) * 2} ${k * 17},${-4 + Math.abs(k) * 5}`, stroke: '#4f8a55', 'stroke-width': 3, fill: 'none' }, gT); S('rect', { x: x + 32, y: y - 70, width: 5, height: 72, fill: '#3b3323' }, gT); for (let k = 0; k < 6; k++) S('path', { d: `M${x + 32},${y - 60 + k * 11} l-5,-3 M${x + 37},${y - 55 + k * 11} l5,-3`, stroke: '#9c8f6a', 'stroke-width': 1 }, gT); }
      S('ellipse', { cx: x, cy: y - 172, rx: 44, ry: 34, fill: '#274632' }, gT); S('ellipse', { cx: x - 20, cy: y - 150, rx: 30, ry: 24, fill: '#2f5a3c' }, gT); S('ellipse', { cx: x + 22, cy: y - 152, rx: 28, ry: 22, fill: '#234030' }, gT);
      S('path', { d: `M${x - 9},${y} L${x - 6},${y - 150} L${x + 6},${y - 150} L${x + 9},${y} Z`, fill: '#8d8672', class: 'jr-trunk' }, gT);
      S('path', { d: `M${x - 9},${y} q-10,4 -18,10 M${x + 9},${y} q10,4 18,10`, stroke: '#8d8672', 'stroke-width': 4, fill: 'none' }, gT);
      if (t.s.includes('knot')) S('ellipse', { cx: x + 5, cy: y - 82, rx: 13, ry: 16, fill: '#7a735f', stroke: '#5c5646', 'stroke-width': 1.5 }, gT);
      if (t.s.includes('holes')) [[-3, -60], [2, -70], [-1, -95], [4, -50]].forEach(([a, b]) => S('circle', { cx: x + a, cy: y + b, r: 1.8, fill: '#1b1509' }, gT));
      if (t.s.includes('rootholes')) [[-14, 5], [-6, -6], [10, 3], [15, 8]].forEach(([a, b]) => S('circle', { cx: x + a, cy: y + b, r: 1.9, fill: '#1b1509' }, gT));
      if (t.s.includes('bark')) { S('path', { d: `M${x - 6},${y - 120} l10,2 l-1,34 l-9,-3 Z`, fill: '#c9bf9f' }, gT); S('path', { d: `M${x - 20},${y + 6} l12,-3 l3,5 l-13,3Z`, fill: '#6b644f' }, gT); }
      if (t.s.includes('leaves')) for (let k = 0; k < 16; k++) S('ellipse', { cx: x - 34 + (k * 37 % 68), cy: y + 6 + (k * 13 % 16), rx: 4, ry: 1.8, fill: k % 2 ? '#8a7a3a' : '#6d6a35', transform: `rotate(${k * 40} ${x - 34 + (k * 37 % 68)} ${y + 6 + (k * 13 % 16)})` }, gT);
      S('rect', { x: x - 48, y: y - 210, width: 96, height: 232, fill: 'transparent' }, gT);
      const lb = S('text', { x, y: y + 40, 'text-anchor': 'middle', class: 'jr-num' }, gT); lb.textContent = i + 1;
      const pick = () => { st.sel = i; svg.querySelectorAll('.jr-tree').forEach((e, k) => e.classList.toggle('sel', k === i)); show(); };
      gT.addEventListener('click', pick); gT.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
      if (st.tested[i] === 'out') gT.classList.add('gone');
    });
    scene.classList.add('par'); scene.insertAdjacentHTML('afterbegin', '<img class="jr-bg" src="img/forest.jpg" alt="">');
    scene.append(svg); scene.insertAdjacentHTML('beforeend', CAP); parallax(scene);

    function show() {
      const i = st.sel, head = `<p class="jr-meta">${tr('ضربات الساطور الباقية: <b>{0}</b> · في السلة: <b>{1}</b>', st.cuts, st.got.length)}</p>`;
      if (i == null) {
        card.innerHTML = `<h3>${tr('أنت في أعالي الجدول')}</h3><p>${tr('شجر العود شجر ظلّ تحت الغابة. والبينان يجدون المصاب منه غالباً على الضفاف الشديدة الانحدار للجداول الجافة، وعلى السفوح والحواف.')}</p><p>${tr('الشجرة السليمة لا عود فيها. قدّر الباحثون أن واحدة من كل عشر فيها عود، ووجدت دراسة غونونغ بالونغ النصف. أمامك ست أشجار وخمس ضربات ساطور. اضغط على شجرة وافحصها.')}</p>${head}`;
        return;
      }
      const t = TREES[i], signs = t.s.length ? `<ul class="jr-signs">${t.s.map(k => `<li>${SIGN[k]}</li>`).join('')}</ul>` : `<p>${tr('لا علامة ظاهرة. جذع مستقيم ولحاء سليم.')}</p>`;
      let res = '';
      if (st.thumped[i]) res += `<p class="jr-res">${t.hollow ? tr('طرقتَ الجذع: <b>صوت أجوف</b>. علامة يعرفها البينان.') : tr('طرقتَ الجذع: صوت مصمت.')}</p>`;
      const r = st.tested[i];
      if (r === 'no') res += `<p class="jr-res no">${tr('شققتَ إلى قلب الخشب: <b>أبيض نظيف</b>. لا عود. الجامع الخبير يتركها ولا يعيد الضرب.')}</p>`;
      if (r === 'yes') res += `<p class="jr-res ok">${t.where === 'root' ? tr('شققتَ عند الجذور: <b>خشب داكن دهني</b>. فيها عود، في الجذور.') : tr('شققتَ عند العلامة: <b>خشب داكن دهني</b>. فيها عود، في الجذع.')}</p>`;
      if (r === 'out' || r === 'kept') res += `<p class="jr-res ok">${r === 'kept' ? tr('أخذتَ العود وتركتَ الشجرة قائمة.') : tr('قطعتَ الشجرة وأخذتَ عودها.')}</p>`;
      const can = !r && st.cuts > 0;
      card.innerHTML = `<h3>${tr('الشجرة {0}', i + 1)}</h3>${signs}${res}
        <div class="jr-act">
          ${!st.thumped[i] && !r ? `<button type="button" data-a="thump">${tr('اطرق الجذع')}</button>` : ''}
          ${can ? `<button type="button" data-a="cut">${t.s.includes('rootholes') ? tr('اختبر بالساطور عند الجذور') : tr('اختبر بالساطور')}</button>` : ''}
          ${r === 'yes' ? `<button type="button" data-a="keep">${tr('خذ العود واترك الشجرة')}</button><button type="button" data-a="fell">${tr('اقطع الشجرة')}</button>` : ''}
          ${st.got.length ? `<button type="button" class="go" data-a="camp">${tr('إلى المخيم بما جمعت')}</button>` : ''}
        </div>${!st.got.length && st.cuts === 0 && !Object.values(st.tested).includes('yes') ? `<p class="jr-res no">${tr('انتهت ضرباتك ولم تجد عوداً. هكذا يعود كثير من الجامعين.')} <button type="button" data-a="again">${tr('ابدأ من جديد')}</button></p>` : ''}${head}
        ${t.s.includes('palm') && !r ? `<p class="jr-hint">${tr('النخلة الشوكية تدل البينان على أن شجر العود ينبت هنا، لا على أن الشجرة مصابة.')}</p>` : ''}`;
    }
    card.addEventListener('click', e => {
      const a = e.target.dataset && e.target.dataset.a; if (!a) return; const i = st.sel, t = TREES[i];
      if (a === 'thump') st.thumped[i] = 1;
      if (a === 'cut') { st.cuts--; st.tested[i] = t.oud ? 'yes' : 'no'; }
      if (a === 'keep') { st.tested[i] = 'kept'; st.got.push(t.oud); }
      if (a === 'fell') { st.tested[i] = 'out'; st.got.push(t.oud); st.felled++; svg.querySelectorAll('.jr-tree')[i].classList.add('gone'); }
      if (a === 'camp') { st.step = 1; return extract(); }
      if (a === 'again') { reset(); return forest(); }
      show();
    });
    frame(w); show();
  }

  // ───── 2. الاستخراج ─────
  function extract() {
    const rich = Math.max(...st.got);
    const w = H(`<div class="jr-grid"><div class="jr-scene pad par"><img class="jr-bg dim" src="img/camp.jpg" alt=""><canvas width="420" height="420" class="jr-cv" aria-label="${tr('قطعة خشب تُكشط حتى يظهر العود')}"></canvas>${CAP}</div><div class="jr-card"><h3>${tr('نظّف العود من الخشب الأبيض')}</h3><p>${tr('العود هو الخشب الداكن المشبع بالدهن وحده. اسحب إصبعك على القطعة لتكشط الخشب الأبيض عنه. كل ما بقي من الأبيض ينزل بالدرجة.')}</p><p class="jr-meta">${tr('انكشف من العود:')} <b id="jrPct">0</b>%</p><div class="jr-act"><button type="button" class="go" id="jrNext" disabled>${tr('إلى الفرز')}</button><button type="button" id="jrSkip">${tr('اكشطه كله عني')}</button></div><p class="jr-hint">${tr('في التقارير الرسمية أسماء لطرق الحصاد: «باهات» بالإزميل، و«توبوك» بالتقطيع في كاليمنتان الشرقية.')}</p></div></div>`).firstChild;
    const cv = w.querySelector('canvas'), cx = cv.getContext('2d'), W = 420;
    const base = document.createElement('canvas'); base.width = base.height = W; const bx = base.getContext('2d');
    const top = document.createElement('canvas'); top.width = top.height = W; const tx = top.getContext('2d');
    const blob = (c, k) => { c.beginPath(); for (let a = 0; a <= 6.3; a += .12) { const r = k * (1 + .16 * Math.sin(a * 3 + 1) + .1 * Math.sin(a * 7)); c.lineTo(210 + Math.cos(a) * r * 1.25, 210 + Math.sin(a) * r * .8); } c.closePath(); };
    bx.fillStyle = '#d8c9a0'; blob(bx, 150); bx.fill();
    const core = rich === 2 ? 92 : 64, gr = bx.createRadialGradient(205, 212, 6, 210, 210, core * 1.3);
    gr.addColorStop(0, '#120a05'); gr.addColorStop(.7, rich === 2 ? '#2a170b' : '#4a2f18'); gr.addColorStop(1, '#6b4a26');
    bx.fillStyle = gr; blob(bx, core); bx.fill();
    bx.strokeStyle = 'rgba(0,0,0,.35)'; for (let i = 0; i < 26; i++) { bx.beginPath(); bx.moveTo(150 + i * 5, 190 + (i * 17 % 44)); bx.lineTo(160 + i * 5, 196 + (i * 17 % 44)); bx.stroke(); }
    tx.fillStyle = '#e4d8b4'; blob(tx, 150); tx.fill(); tx.strokeStyle = 'rgba(150,125,80,.5)'; for (let i = 0; i < 40; i++) { tx.beginPath(); tx.moveTo(40, 100 + i * 6); tx.bezierCurveTo(150, 92 + i * 6, 280, 110 + i * 6, 390, 98 + i * 6); tx.stroke(); }
    tx.globalCompositeOperation = 'destination-in'; tx.fillStyle = '#000'; blob(tx, 150); tx.fill(); tx.globalCompositeOperation = 'destination-out'; tx.strokeStyle = '#000'; tx.fillStyle = '#000';
    const mask = document.createElement('canvas'); mask.width = mask.height = W; const mx = mask.getContext('2d'); mx.fillStyle = '#000'; blob(mx, core); mx.fill();
    const md = mx.getImageData(0, 0, W, W).data, pts = []; for (let y = 0; y < W; y += 6) for (let x = 0; x < W; x += 6) if (md[(y * W + x) * 4 + 3] > 0) pts.push([x, y]);
    const draw = () => { cx.clearRect(0, 0, W, W); cx.drawImage(base, 0, 0); cx.drawImage(top, 0, 0); };
    let pct = 0;
    const measure = () => { const d = tx.getImageData(0, 0, W, W).data; let n = 0; for (const [x, y] of pts) if (d[(y * W + x) * 4 + 3] < 40) n++; pct = Math.round(n / pts.length * 100); w.querySelector('#jrPct').textContent = pct; w.querySelector('#jrNext').disabled = pct < 60; };
    let down = false, last = null;
    const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * W / r.height]; };
    const scrape = e => { const p = pos(e); tx.lineWidth = 46; tx.lineCap = 'round'; tx.beginPath(); tx.moveTo(...(last || p)); tx.lineTo(...p); tx.stroke(); last = p; draw(); };
    cv.addEventListener('pointerdown', e => { down = true; last = null; cv.setPointerCapture(e.pointerId); scrape(e); });
    cv.addEventListener('pointermove', e => { if (down) scrape(e); });
    cv.addEventListener('pointerup', () => { down = false; measure(); });
    w.querySelector('#jrSkip').addEventListener('click', () => { tx.fillRect(0, 0, W, W); draw(); measure(); });
    w.querySelector('#jrNext').addEventListener('click', () => { st.clean = pct; st.step = 2; sort(); });
    draw(); frame(w); parallax(w.firstChild);
  }

  // ───── 3. الفرز ─────
  const GR = [{ k: 4, n: tr('تريبل سوبر') }, { k: 3, n: tr('دبل سوبر') }, { k: 2, n: tr('سوبر') }, { k: 1, n: 'AB' }, { k: 0, n: tr('أقل من AB') }];
  const CORE = ['#a88a58', '#6b4a26', '#3a2312', '#1c1009', '#0d0704'], RIM = ['#e0cfa2', '#b89a66', '#8a6233', '#5a3a1c', '#3a2312'], FILL = [26, 48, 66, 80, 92];
  const paint = k => `radial-gradient(circle at 40% 40%, ${CORE[k]} 0 ${FILL[k]}%, ${RIM[k]} 100%)`;
  function sort() {
    if (!st.sort) { const rich = st.got.includes(2); st.sort = { i: 0, ok: 0, items: (rich ? [4, 2, 3, 0, 4, 1, 3, 2] : [2, 1, 0, 1, 2, 0, 1, 1]).map((k, j) => ({ k, id: j })) }; }
    const q = st.sort, it = q.items[q.i];
    const w = H(`<div class="jr-grid"><div class="jr-scene pad par"><img class="jr-bg dim" src="img/sort.jpg" alt=""><div class="jr-chip" style="background:${paint(it.k)}"></div>${CAP}</div><div class="jr-card"><h3>${tr('القطعة {0} من {1}: في أي سلة؟', q.i + 1, q.items.length)}</h3><p>${tr('التاجر يفرز بالعين واليد: كلما كانت القطعة أغمق وأثقل علت درجتها. طابق لون القطعة مع الدرجة. أسماء الدرجات من عُرف سوق العود.')}</p><div class="jr-act col">${GR.map(g => `<button type="button" data-k="${g.k}"><i class="jr-sw" style="background:${paint(g.k)}"></i><b>${g.n}</b></button>`).join('')}</div><p class="jr-res" id="jrFb"></p></div></div>`).firstChild;
    w.querySelector('.jr-act').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return; const ok = +b.dataset.k === it.k; if (ok) q.ok++;
      w.querySelectorAll('.jr-act button').forEach(x => x.disabled = true);
      const fb = w.querySelector('#jrFb'); fb.className = 'jr-res ' + (ok ? 'ok' : 'no'); fb.textContent = ok ? tr('صحيح.') : tr('هذه {0}.', GR.find(g => g.k === it.k).n);
      setTimeout(() => { q.i++; if (q.i >= q.items.length) { st.step = 3; end(); } else sort(); }, 800);
    });
    frame(w);
  }

  // ───── 4. الحصيلة ─────
  function end() {
    const q = st.sort, rich = st.got.includes(2);
    const w = H(`<div class="jr-end"><img class="jr-endimg" src="img/river.jpg" alt=""><h3>${rich ? tr('رجعتَ بعود ثقيل') : tr('رجعتَ بعود من الدرجات الأدنى')}</h3>
      <dl class="kv"><dt>${tr('أشجار فيها عود وجدتَها')}</dt><dd>${tr('{0} من {1}', st.got.length, 3)}</dd><dt>${tr('أشجار قطعتَها')}</dt><dd>${st.felled}</dd><dt>${tr('نظافة الكشط')}</dt><dd>${st.clean}%</dd><dt>${tr('الفرز الصحيح')}</dt><dd>${tr('{0} من {1}', q.ok, q.items.length)}</dd></dl>
      <p>${st.felled ? tr('قطعتَ الشجرة كلها. هذا ما جرى في غونونغ بالونغ: في موجة 1991 قُطع نحو ثلاثة أرباع الأشجار، ونصفها لم يكن فيه عود.') : tr('أخذتَ العود وتركتَ الأشجار قائمة، كما يفعل البينان كثيراً: يقطعون الخشب الدهني وحده.')}</p>
      <p>${tr('عند البيع، التاجر في الغالب يعطي الخليط كله درجة واحدة متوسطة، ولهذا يبيع الجامعون قطع الدرجة الأولى وحدها. في كاليمنتان الغربية سنة 1996 كان الوسيط يدفع 200 إلى 300 دولار لكيلو أعلى درجة. ويخرج الجامعون في مجموعات من واحد إلى خمسة أقارب يتقاسمون التكلفة والربح بالتساوي.')}</p>
      <p class="refs">${tr('المصدر: دونوفان وبوري 2004، باولي وزملاؤه 2001، تقرير TRAFFIC. انظر <a href="#sources">المصادر</a>.')}</p>
      <div class="jr-act"><button type="button" class="go" id="jrAgain">${tr('ادخل الغابة من جديد')}</button></div></div>`).firstChild;
    w.querySelector('#jrAgain').addEventListener('click', () => { reset(); forest(); });
    frame(w);
  }
  forest();
})();
