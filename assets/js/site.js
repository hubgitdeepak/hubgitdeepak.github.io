/* Homi Energy website behaviour.
   All words and photos come from content.js. You do not need to edit this file. */
(() => {
const S = window.SITE;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const arrow = '<svg viewBox="0 0 20 20"><path d="M4 10h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

/* drawings used when a product has no photo */
const ICONS = {
  battery: '<rect x="44" y="38" width="104" height="58" rx="8"/><path d="M148 55h10v24h-10M64 52v30M84 52v30M104 52v30M124 52v30"/>',
  wave: '<path d="M24 67c15-38 30-38 45 0s30 38 45 0 30-38 45 0"/><path d="M24 67h152" stroke-dasharray="4 7"/>',
  rectifier: '<path d="M18 67c10-24 20-24 30 0s20 24 30 0"/><rect x="88" y="44" width="40" height="46" rx="5"/><path d="M98 76l20-20M138 58h44M138 76h44"/>',
  machine: '<circle cx="100" cy="67" r="38"/><circle cx="100" cy="67" r="20"/><path d="M100 29v18M100 87v18M62 67h18M120 67h18M73 40l13 13M114 81l13 13M127 40l-13 13M86 81l-13 13"/>',
  board: '<rect x="50" y="30" width="100" height="74" rx="6"/><rect x="82" y="52" width="36" height="30" rx="3"/><path d="M70 30v-10M90 30v-10M110 30v-10M130 30v-10M70 104v10M90 104v10M110 104v10M130 104v10"/>'
};
const CHAIN_ICONS = [
  '<circle cx="20" cy="20" r="7"/><path d="M20 4v4M20 32v4M4 20h4M32 20h4M9 9l3 3M28 28l3 3M31 9l-3 3M12 28l-3 3"/>',
  '<path d="M4 20c4-10 8-10 12 0s8 10 12 0 6-8 8-4"/>',
  '<rect x="6" y="10" width="28" height="20" rx="3"/><path d="M12 20h6M22 17v6M19 20h6"/>',
  '<rect x="6" y="12" width="26" height="16" rx="3"/><path d="M32 17h3v6h-3M12 17v6M18 17v6M24 17v6"/>',
  '<rect x="8" y="8" width="24" height="24" rx="4"/><path d="M14 14h12v12H14zM8 14H4M8 26H4M36 14h-4M36 26h-4"/>',
  '<circle cx="20" cy="20" r="13"/><circle cx="20" cy="20" r="4"/><path d="M20 7v9M20 24v9M7 20h9M24 20h9"/>'
];
const KB = [['60% 45%', '--dx:-2%'], ['70% 50%', '--dx:2%'], ['55% 40%', '--dy:-2%'], ['40% 60%', '--dx:-2%'], ['65% 50%', '--dx:2%']];

/* ---------- contact details ---------- */
const C = S.contact;
const tel = p => p.replace(/[^\d+]/g, '');
$('#cdet').innerHTML =
  `<div><b>Address</b>${esc(C.address)}</div>` +
  `<div><b>Call</b>${C.phones.map(p => `<a href="tel:${tel(p)}">${esc(p)}</a>`).join('<br>')}</div>` +
  `<div><b>Email</b><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></div>` +
  `<div><b>Hours</b>${esc(C.hours)}</div>`;
$('#gstin').textContent = C.gstin ? 'GSTIN ' + C.gstin : '';
$('#year').textContent = new Date().getFullYear();

/* ---------- sound ---------- */
let snd = true, ac = null; try { snd = localStorage.getItem('homiSnd') !== '0' } catch (e) {}
const sIcon = () => { $('#snd').innerHTML = snd ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>'; $('#snd').setAttribute('aria-label', snd ? 'Turn click sounds off' : 'Turn click sounds on') };
const tone = (f1, f2, dur, vol) => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + .02) } catch (e) {} };
const click = () => { if (snd) tone(1400, 700, .07, .06) };
const tick = () => { if (snd && ac && ac.state === 'running') tone(520, 880, .12, .035) };
document.addEventListener('click', e => { if (e.target.closest('a,button,label')) click() });
$('#snd').onclick = () => { snd = !snd; try { localStorage.setItem('homiSnd', snd ? '1' : '0') } catch (e) {} sIcon(); if (snd) tone(660, 990, .12, .05) }; sIcon();

/* ---------- header, mobile menu, login ---------- */
const hdr = $('#hdr'), mnav = $('#mnav');
$('#burger').onclick = () => { mnav.hidden = false; document.body.style.overflow = 'hidden' };
const closeM = () => { mnav.hidden = true; document.body.style.overflow = '' };
$('#mclose').onclick = closeM; $$('#mnav a').forEach(a => a.addEventListener('click', closeM));
const lg = $('#lg');
if (S.showLogin === false) { $('#loginBtn').hidden = true; $('#mlogin').hidden = true }
const openLg = () => { closeM(); lg.showModal() };
$('#loginBtn').onclick = openLg; $('#mlogin').onclick = openLg;
lg.querySelector('[data-close]').onclick = () => lg.close();
lg.addEventListener('click', e => { if (e.target === lg) lg.close() });
$('#lgf').addEventListener('submit', e => { e.preventDefault(); const m = $('#lmsg'); m.innerHTML = `Partner login is coming soon. Until then, write to <a href="mailto:${esc(C.email)}">${esc(C.email)}</a>.`; m.hidden = false });

/* ---------- hero slideshow ---------- */
const reel = $('#reel');
reel.innerHTML = S.heroSlides.map((s, i) => { const [o, d] = KB[i % KB.length]; return `<figure class="slide${i ? '' : ' on'}" style="margin:0;--o:${o};${d}"><img src="${esc(s.img)}" alt="${esc(s.caption)}"${i ? ' loading="lazy"' : ' fetchpriority="high"'}></figure>` }).join('');
const slides = $$('.slide'), hero = $('.hero'); let ri = 0, rpaused = false, rt = null; const DUR = 6000;
$('#rbars').innerHTML = slides.map((s, i) => `<button aria-label="Show slide ${i + 1}"><i><b></b></i></button>`).join('');
const bars = $$('#rbars button');
const showR = i => { ri = (i + slides.length) % slides.length; slides.forEach((s, j) => s.classList.toggle('on', j === ri)); bars.forEach((b, j) => { b.classList.toggle('on', j === ri); b.classList.toggle('done', j < ri); const f = b.querySelector('b'); f.style.animation = 'none'; f.offsetWidth; f.style.animation = '' }); $('#rcap').textContent = S.heroSlides[ri].caption; clearTimeout(rt); if (!rpaused && !RM) rt = setTimeout(() => showR(ri + 1), DUR) };
hero.style.setProperty('--dur', DUR / 1000 + 's');
bars.forEach((b, i) => b.onclick = () => showR(i));
const pIcon = () => { $('#rpause').innerHTML = rpaused ? '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>'; $('#rpause').setAttribute('aria-label', rpaused ? 'Play reel' : 'Pause reel') };
$('#rpause').onclick = () => { rpaused = !rpaused; hero.classList.toggle('paused', rpaused); pIcon(); if (rpaused) { clearTimeout(rt); $$('.slide img').forEach(im => im.style.animationPlayState = 'paused') } else { $$('.slide img').forEach(im => im.style.animationPlayState = ''); showR(ri + 1) } };
pIcon(); showR(0);

/* ---------- infinity loop particles ---------- */
const cv = $('#loopc'), cx = cv.getContext('2d'); let CW = 0, CH = 0, DPR = 1, heroVis = true; const parts = [];
for (let i = 0; i < 170; i++) parts.push({ t: Math.random() * Math.PI * 2, s: .0025 + Math.random() * .004, o: (Math.random() - .5) * 16, r: .8 + Math.random() * 2.2 });
const size = () => { DPR = Math.min(2, devicePixelRatio || 1); CW = cv.clientWidth; CH = cv.clientHeight; cv.width = CW * DPR; cv.height = CH * DPR };
new ResizeObserver(size).observe(cv);
const lem = (t, a, X, Y) => { const s = Math.sin(t), c = Math.cos(t), d = 1 + s * s; return [X + a * c / d, Y + a * s * c / d] };
const mix = k => { const A = [166, 240, 124], B = [255, 140, 70]; return A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',') };
const draw = () => {
  cx.setTransform(DPR, 0, 0, DPR, 0, 0); cx.clearRect(0, 0, CW, CH);
  const wide = CW > 760, a = wide ? Math.min(CW * .24, 330) : CW * .36, X = wide ? CW * .72 : CW * .5, Y = wide ? CH * .48 : CH * .2;
  cx.globalCompositeOperation = 'source-over'; cx.lineWidth = 1.2; cx.strokeStyle = 'rgba(166,240,124,.16)'; cx.beginPath();
  for (let t = 0; t <= Math.PI * 2 + .05; t += .03) { const [x, y] = lem(t, a, X, Y); t ? cx.lineTo(x, y) : cx.moveTo(x, y) } cx.stroke();
  cx.globalCompositeOperation = 'lighter';
  for (const p of parts) { if (!RM) p.t += p.s; const [x, y] = lem(p.t, a, X, Y), nx = Math.cos(p.t * 3) * p.o * .6, ny = Math.sin(p.t * 2) * p.o * .6; const k = Math.min(1, Math.max(0, (x - (X - a)) / (2 * a))); const col = mix(k); cx.fillStyle = `rgba(${col},.18)`; cx.beginPath(); cx.arc(x + nx, y + ny, p.r * 3.2, 0, 7); cx.fill(); cx.fillStyle = `rgba(${col},.95)`; cx.beginPath(); cx.arc(x + nx, y + ny, p.r, 0, 7); cx.fill() }
  if (!RM && heroVis) requestAnimationFrame(draw);
};
new IntersectionObserver(es => { const was = heroVis; heroVis = es[0].isIntersecting; if (heroVis && !was && !RM) requestAnimationFrame(draw) }).observe(hero);
size(); draw();

/* ---------- magnetic buttons ---------- */
if (matchMedia('(hover:hover)').matches && !RM) $$('.mag').forEach(b => { b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)` }); b.addEventListener('mouseleave', () => b.style.transform = '') });

/* ---------- ticker ---------- */
const inf = '<svg viewBox="0 0 34 18"><path d="M17 9C14 4 6 3 5 9s9 5 12 0 11-6 12 0-9 5-12 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>';
const one = S.ticker.map(t => `<span>${esc(t)}${inf}</span>`).join(''); $('#ttrack').innerHTML = one + one;

/* ---------- products ---------- */
const P = S.products;
const fig = p => p.img ? `<img src="${esc(p.img)}" alt="${esc(p.title)}" loading="lazy">` : `<svg class="ico" viewBox="0 0 200 134" preserveAspectRatio="xMidYMid meet">${ICONS[p.icon] || ICONS.board}</svg>`;
$('#pgrid').innerHTML = P.map((p, i) => `<button class="pcard" data-i="${i}">${p.isNew ? '<span class="badge">New</span>' : ''}<div class="pfig">${fig(p)}</div><div class="pbody"><h3>${esc(p.title)}</h3><p>${esc(p.short)}</p><span class="more">Learn more &rarr;</span></div></button>`).join('');
$('#mpanel').innerHTML = P.map((p, i) => `<a href="#technology" data-i="${i}"><span class="th">${p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy">` : `<svg class="ico" viewBox="0 0 200 134" fill="none" stroke="#3e9136" stroke-width="5">${ICONS[p.icon] || ICONS.board}</svg>`}</span><span><b>${esc(p.title)}</b><span>${esc(p.short)}</span></span></a>`).join('');
const list = a => (a || []).map(u => `<li>${esc(u)}</li>`).join('');
const dlg = $('#dlg');
const openP = i => {
  const p = P[i];
  dlg.innerHTML = `<div class="dimg">${fig(p)}<button class="dx" aria-label="Close">&times;</button></div><div class="dhd"><div class="kick">Technology</div><h3>${esc(p.title)}</h3><p>${esc(p.details)}</p></div><div class="dbody"><div><h4>Where it's used</h4><ul>${list(p.uses)}</ul></div><div><h4>What we offer</h4><ul>${list(p.offers)}</ul></div></div><div class="dfoot"><a class="btn btn-o" href="#contact" data-need="product" data-about="${esc(p.title)}">Request a datasheet ${arrow}</a><a class="btn btn-g" href="#contact" data-need="dev" data-about="${esc(p.title)}">Discuss a custom design</a></div>`;
  dlg.querySelector('.dx').onclick = () => dlg.close();
  dlg.querySelectorAll('.dfoot a').forEach(a => a.addEventListener('click', () => { dlg.close(); prefill(a.dataset.need, a.dataset.about) }));
  dlg.showModal();
};
$$('.pcard').forEach(b => { b.onclick = () => openP(+b.dataset.i); if (!RM) b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; b.style.setProperty('--mx', x * 100 + '%'); b.style.setProperty('--my', y * 100 + '%'); b.style.setProperty('--ry', (x - .5) * 6 + 'deg'); b.style.setProperty('--rx', (.5 - y) * 6 + 'deg') }); b.addEventListener('mouseleave', () => { b.style.setProperty('--rx', '0deg'); b.style.setProperty('--ry', '0deg') }) });
$$('#mpanel a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); openP(+a.dataset.i) }));
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close() });

/* ---------- HOMI method ---------- */
const MV = [
  '<svg viewBox="0 0 400 290"><rect x="20" y="70" width="360" height="190" rx="12" fill="#f4f8f1"/><path d="M20 165h360M200 70v190" stroke="#dce6d7" stroke-dasharray="4 6"/><path d="M30 165C70 85 110 85 150 165S230 245 270 165 350 85 380 165" fill="none" stroke="#3e9136" stroke-width="3.5"/><path d="M30 165C70 110 110 110 150 165S230 220 270 165 350 110 380 165" fill="none" stroke="#e96020" stroke-width="2.5" stroke-dasharray="7 6"/><text x="30" y="282" fill="#56685c" font-size="14" font-family="Inter">Simulation: current against reference</text></svg>',
  '<svg viewBox="0 0 400 290"><g fill="none" stroke="#3e9136" stroke-width="3" stroke-linecap="round"><path d="M50 90h80v40M50 240h80v-40M130 130l-14 20h28zM130 200l-14-20h28zM130 165h70"/><path d="M200 165c5-14 15-14 20 0s15 14 20 0 15-14 20 0 15 14 20 0"/><path d="M280 165h60v-22M340 187v20h-60M325 143h30M325 187h30" stroke="#e96020"/><path d="M340 207v33H50"/></g><circle cx="50" cy="90" r="6" fill="#3e9136"/><text x="44" y="76" fill="#56685c" font-size="14" font-family="Inter">Vin</text><text x="312" y="128" fill="#56685c" font-size="14" font-family="Inter">Vout</text></svg>',
  '<img src="assets/img/dc-dc-converter-prototype.jpg" alt="Isolated DC-DC converter prototype with transformers" loading="lazy">',
  '<img src="assets/img/controller-test-bench.jpg" alt="Controller board on the test bench" loading="lazy">'
];
$('#mvis').insertAdjacentHTML('beforeend', MV.map((m, i) => `<div class="mp${i ? '' : ' on'}">${m}</div>`).join(''));
const mps = $$('.mp'), steps = $$('.step'), mlet = $$('#mlet i'), L = 'HOMI';
const setM = i => { mps.forEach((p, j) => p.classList.toggle('on', j === i)); steps.forEach((p, j) => p.classList.toggle('on', j === i)); mlet.forEach((p, j) => p.classList.toggle('on', j === i)); $('#bigl').textContent = L[i]; $('#bigl').style.opacity = i > 1 ? 0 : 1 };
const mo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setM(steps.indexOf(e.target)) }), { rootMargin: '-45% 0px -45% 0px' }); steps.forEach(s => mo.observe(s));

/* ---------- energy chain ---------- */
const CH6 = S.energyChain.slice(0, 6);
$('#crow').insertAdjacentHTML('beforeend', CH6.map((c, i) => `<button class="cn" data-i="${i}"><span class="c"><svg viewBox="0 0 40 40">${CHAIN_ICONS[i]}</svg></span>${esc(c.label)}</button>`).join(''));
$('#cimg').innerHTML = CH6.map(c => `<img src="${esc(c.img)}" alt="" loading="lazy">`).join('');
const cns = $$('.cn'), cims = $$('#cimg img'), chain = $('#chain'); let cs = -1;
const setC = i => { if (i === cs) return; const first = cs < 0; cs = i; cns.forEach((b, j) => { b.classList.toggle('on', j === i); b.classList.toggle('past', j < i) }); cims.forEach((m, j) => m.classList.toggle('on', j === i)); const c = CH6[i]; $('#ctxt').innerHTML = `<div class="swap"><div class="k">Stage ${i + 1} of ${CH6.length}</div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p><div class="chips">${(c.tags || []).map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div></div>`; if (!first) tick() };
const chainPos = () => { const r = chain.getBoundingClientRect(), span = chain.offsetHeight - innerHeight; const p = Math.min(1, Math.max(0, -r.top / span)); $('#cfill').style.width = (p * 100) + '%'; setC(Math.min(CH6.length - 1, Math.floor(p * CH6.length))) };
cns.forEach(b => b.onclick = () => { const i = +b.dataset.i, top = chain.getBoundingClientRect().top + scrollY, span = chain.offsetHeight - innerHeight; scrollTo({ top: top + span * (i + .5) / CH6.length, behavior: RM ? 'auto' : 'smooth' }) });
setC(0);

/* ---------- carousels ---------- */
$('#atrack').innerHTML = S.applications.map(a => `<article class="acard"><img src="${esc(a.img)}" alt="" loading="lazy"><div class="t"><span class="tag">${esc(a.tag)}</span><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p></div></article>`).join('');
$('#ltrack').innerHTML = S.labPhotos.map(l => `<figure class="lcard"><div class="ph"><img src="${esc(l.img)}" alt="${esc(l.caption)}" loading="lazy"></div><figcaption>${esc(l.caption)}</figcaption></figure>`).join('');
$$('[data-car]').forEach(car => {
  const tr = car.querySelector('.track'), items = [...tr.children], dots = car.querySelector('.cdots'); let idx = 0, timer = null, hold = false;
  if (!items.length) return;
  const per = () => Math.max(1, Math.round(tr.clientWidth / (items[0].offsetWidth + 20))), pages = () => Math.max(1, items.length - per() + 1);
  const drawDots = () => { dots.innerHTML = Array.from({ length: pages() }, (_, i) => `<button aria-label="Go to ${i + 1}"><i></i></button>`).join(''); [...dots.children].forEach((d, i) => d.onclick = () => { go(i); pause() }); mark() };
  const mark = () => [...dots.children].forEach((d, i) => d.classList.toggle('on', i === idx));
  const go = i => { const n = pages(); idx = (i + n) % n; tr.scrollTo({ left: items[idx].offsetLeft - items[0].offsetLeft, behavior: RM ? 'auto' : 'smooth' }); mark() };
  const start = () => { clearInterval(timer); if (!RM) timer = setInterval(() => { if (!hold) go(idx + 1) }, 4200) };
  const pause = () => { hold = true; clearTimeout(car._r); car._r = setTimeout(() => hold = false, 9000) };
  car.querySelector('.arw.l').onclick = () => { go(idx - 1); pause() }; car.querySelector('.arw.r').onclick = () => { go(idx + 1); pause() };
  car.addEventListener('mouseenter', () => hold = true); car.addEventListener('mouseleave', () => hold = false);
  tr.addEventListener('touchstart', pause, { passive: true });
  tr.addEventListener('scroll', () => { clearTimeout(tr._s); tr._s = setTimeout(() => { const x = tr.scrollLeft; let best = 0; items.forEach((it, i) => { if (Math.abs(it.offsetLeft - items[0].offsetLeft - x) < Math.abs(items[best].offsetLeft - items[0].offsetLeft - x)) best = i }); idx = Math.min(best, pages() - 1); mark() }, 120) }, { passive: true });
  car.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { go(idx + 1); pause() } if (e.key === 'ArrowLeft') { go(idx - 1); pause() } });
  new ResizeObserver(drawDots).observe(tr); start();
});

/* ---------- the page as a circuit ---------- */
const main = $('#main'), wf = $('#wfill'), wire = $('.wire');
const nodes = $$('[data-node]').map(s => { const d = document.createElement('i'); d.className = 'wn'; wire.appendChild(d); return { s, d } });
const placeNodes = () => nodes.forEach(n => { n.y = n.s.offsetTop + 90; n.d.style.top = n.y - 6 + 'px' });
new ResizeObserver(placeNodes).observe(main);
const onScroll = () => { const y = scrollY; hdr.classList.toggle('solid', y > 40); const f = Math.max(0, y + innerHeight * .55 - main.offsetTop); wf.style.height = Math.min(f, main.offsetHeight) + 'px'; nodes.forEach(n => n.d.classList.toggle('on', f >= n.y)); chainPos() };
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); placeNodes(); onScroll();

/* ---------- enquiry form ---------- */
const form = $('#form'), fmsg = $('#fmsg');
function prefill(need, about) {
  const r = form.querySelector(`input[name=need][value="${need}"]`); if (r) r.checked = true;
  const m = $('#fm'); if (about && !m.value) m.value = `About: ${about}\n`;
}
const say = (html, err) => { fmsg.innerHTML = html; fmsg.classList.toggle('err', !!err); fmsg.hidden = false };
form.addEventListener('submit', async e => {
  e.preventDefault();
  const need = form.querySelector('input[name=need]:checked').closest('label').textContent.trim();
  const name = $('#fn').value.trim(), email = $('#fe').value.trim(), org = $('#fo').value.trim(), phone = $('#fp').value.trim(), details = $('#fm').value.trim();
  const subject = need + (org ? ` from ${org}` : '');
  const message = [details, '', org && `Organisation: ${org}`, phone && `Phone: ${phone}`].filter(x => x !== '' && x !== false).join('\n') || '(no details given)';
  const mailto = `mailto:${C.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
  const btn = form.querySelector('button[type=submit]'); btn.disabled = true; say('Sending...');
  try {
    const res = await fetch(S.contactFormUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, subject, message }) });
    if (!res.ok) throw new Error(res.status);
    say('Thank you. Your enquiry has been sent, and our engineers will get back to you.'); form.reset();
  } catch (err) {
    say(`We could not send the form just now. <a href="${esc(mailto)}">Send it by email instead</a>, or write to ${esc(C.email)}.`, true);
  } finally { btn.disabled = false }
});
})();
