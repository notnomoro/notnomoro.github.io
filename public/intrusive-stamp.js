/*  intrusive-stamp.js — ferran.log
    Recuadro intrusivo que recibe 4 disparos, crece, tiembla y desaparece.

    Uso automático: pon un elemento al final del writeup y se dispara una vez
    cuando entra en pantalla:
        <div data-stamp="root"></div>
        <div data-stamp="revshell"></div>
        <div data-stamp="root" data-stamp-text="PWNED." data-stamp-tag="uid=0"></div>

    Uso manual:
        IntrusiveStamp.fire('root');
        IntrusiveStamp.fire('revshell', { container: miElemento });

    Fotosensible: se suaviza con prefers-reduced-motion o localStorage 'ferran-ps' = '1'.
    Sonido: los navegadores no dejan sonar audio hasta que el visitante hace clic o
    presiona una tecla en la página; el script lo desbloquea en ese primer gesto.
*/
(() => {
  const PRESETS = {
    root:     { text: 'ROOT.',          tag: 'uid=0(root)' },
    revshell: { text: 'REVERSE SHELL.', tag: 'connect to [10.10.14.43] from 4443' },
  };
  const CFG = {
    sizes: [34, 52, 74, 104],   // tamaño en px de cada disparo
    gap: 125,                   // ms entre disparos
    shake: 'main',              // selector que tiembla un poco con cada disparo ('' para nada)
    sound: true,
    red: '#b3262c',
  };

  const ps = () => {
    try { if (localStorage.getItem('ferran-ps') === '1') return true; } catch (e) {}
    return matchMedia('(prefers-reduced-motion: reduce)').matches;
  };
  const z = (ms) => new Promise((r) => setTimeout(r, ms));

  // ---------- fuente y estilos ----------
  if (!document.querySelector('link[href*="Bebas+Neue"]')) {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=IBM+Plex+Mono&display=swap';
    document.head.appendChild(l);
  }
  const css = document.createElement('style');
  css.textContent = `
.istamp-layer{position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden}
.istamp-layer.in{position:absolute}
.istamp{position:absolute;left:50%;top:50%;opacity:0;will-change:transform}
.istamp-tag{font:11px 'IBM Plex Mono',ui-monospace,monospace;letter-spacing:2px;color:#d0343a;margin-bottom:6px;white-space:nowrap}
.istamp-w{background:#000;border:1px solid #d9d9d9;box-shadow:7px 7px 0 ${CFG.red};padding:4px 12px 0;font-family:'Bebas Neue',Impact,sans-serif;line-height:.95;color:#ededed;letter-spacing:1px;white-space:nowrap;text-shadow:2px 0 rgba(208,52,58,.75),-2px 0 rgba(90,200,220,.55)}`;
  document.head.appendChild(css);

  // ---------- sonido ----------
  let A = null;
  const audio = () => {
    if (!CFG.sound) return null;
    try {
      if (!A) A = new (window.AudioContext || window.webkitAudioContext)();
      if (A.state === 'suspended') A.resume();
      return A;
    } catch (e) { return null; }
  };
  ['pointerdown', 'keydown', 'touchstart'].forEach((e) =>
    addEventListener(e, () => { try { if (!A) A = new (window.AudioContext || window.webkitAudioContext)(); A.resume(); } catch (_) {} }, { once: true, passive: true }));
  const dist = (a) => {
    const w = a.createWaveShaper(), c = new Float32Array(256);
    for (let i = 0; i < 256; i++) c[i] = Math.tanh((i / 128 - 1) * 6);
    w.curve = c; return w;
  };
  const shot = (k) => {
    const a = audio(); if (!a) return;
    const t = a.currentTime;
    const b = a.createBuffer(1, Math.floor(a.sampleRate * 0.45), a.sampleRate), c = b.getChannelData(0);
    for (let i = 0; i < c.length; i++) c[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / c.length, 5);
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = b; f.type = 'lowpass';
    f.frequency.setValueAtTime(8000, t); f.frequency.exponentialRampToValueAtTime(250, t + 0.3);
    g.gain.setValueAtTime(0.55 + k * 0.08, t);
    s.connect(dist(a)).connect(f).connect(g).connect(a.destination); s.start(t);
    const o = a.createOscillator(), og = a.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(30, t + 0.18);
    og.gain.setValueAtTime(1, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    o.connect(og).connect(a.destination); o.start(t); o.stop(t + 0.24);
  };

  // ---------- disparo ----------
  let busy = false;
  async function fire(name = 'root', opts = {}) {
    if (busy) return; busy = true;
    const p = { ...(PRESETS[name] || PRESETS.root), ...opts };
    const soft = ps();
    const layer = document.createElement('div');
    layer.className = 'istamp-layer';
    const host = p.container || document.body;
    if (p.container) {
      layer.classList.add('in');
      if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    }
    const box = document.createElement('div'); box.className = 'istamp';
    const tag = document.createElement('div'); tag.className = 'istamp-tag'; tag.textContent = p.tag || '';
    const w = document.createElement('div'); w.className = 'istamp-w'; w.textContent = p.text;
    box.append(tag, w); layer.appendChild(box); host.appendChild(layer);

    const W = layer.clientWidth, H = layer.clientHeight;
    // que el texto largo nunca se salga de la pantalla
    const fit = (W * 0.86) / Math.max(4, p.text.length * 0.42);
    const sizes = CFG.sizes.map((s) => Math.min(s, fit));
    const cx = W * 0.06 + (Math.random() - 0.5) * W * 0.16, cy = (Math.random() - 0.5) * H * 0.15;
    const shakeEl = CFG.shake ? document.querySelector(CFG.shake) : null;

    let kick = 0, kr = 0, rot = 0, live = true;
    const loop = () => {
      if (!live) return;
      const a = (soft ? 0.4 : 1.4) + kick;
      const dx = (Math.random() - 0.5) * a * 2, dy = (Math.random() - 0.5) * a * 2;
      const dr = (Math.random() - 0.5) * (soft ? 0.2 : 1) + kr;
      box.style.transform = `translate(calc(-50% + ${cx + dx}px),calc(-50% + ${cy + dy}px)) rotate(${rot + dr}deg)`;
      kick *= 0.84; kr *= 0.82; requestAnimationFrame(loop);
    };
    loop();
    const tear = (d) => {
      if (soft) return;
      const k = [];
      for (let i = 0; i < 5; i++) {
        const y1 = (Math.random() * 70) | 0, y2 = Math.min(100, y1 + 10 + ((Math.random() * 30) | 0)), o = ((Math.random() * 14 - 7) | 0);
        k.push({ clipPath: `polygon(-20% -20%,120% -20%,120% ${y1}%,${o}% ${y1}%,${o}% ${y2}%,120% ${y2}%,120% 120%,-20% 120%)` });
      }
      k.push({ clipPath: 'polygon(-20% -20%,120% -20%,120% 120%,-20% 120%)' });
      box.animate(k, { duration: d });
    };

    for (let i = 0; i < sizes.length; i++) {
      box.style.opacity = 1;
      w.style.fontSize = sizes[i] + 'px';
      rot = (Math.random() - 0.5) * (soft ? 1 : 7);
      const sh = 7 + i * 3;
      w.style.boxShadow = `${sh}px ${sh}px 0 ${CFG.red}`;
      shot(i);
      kick = soft ? 4 : 28 + i * 7;
      kr = (Math.random() < 0.5 ? -1 : 1) * (soft ? 1 : 8 + i * 2);
      if (!soft) w.animate([
        { background: '#ededed', color: '#000', boxShadow: `${sh * 2}px ${sh * 2}px 0 ${CFG.red}` },
        { background: '#000', color: '#ededed', boxShadow: `${sh}px ${sh}px 0 ${CFG.red}` },
      ], { duration: 50 });
      tear(90);
      if (shakeEl) shakeEl.animate([
        { transform: 'translate(0,0)' },
        { transform: `translate(${(Math.random() - 0.5) * (soft ? 1 : 5)}px,${(Math.random() - 0.5) * (soft ? 1 : 5)}px)` },
        { transform: 'translate(0,0)' },
      ], { duration: 80 });
      await z(soft ? 240 : CFG.gap);
    }
    await z(110); tear(70); await z(60);
    live = false; layer.remove(); busy = false;
  }

  // ---------- disparo automático al llegar al final ----------
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const d = e.target.dataset;
      const o = {};
      if (d.stampText) o.text = d.stampText;
      if (d.stampTag) o.tag = d.stampTag;
      fire(d.stamp, o);
    });
  }, { threshold: 0.6 }) : null;
  const scan = () => document.querySelectorAll('[data-stamp]').forEach((el) => io && io.observe(el));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan();

  window.IntrusiveStamp = { fire, PRESETS, CFG, scan };
})();
