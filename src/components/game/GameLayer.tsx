import { useEffect, useState } from "react";
import { getLocalizedPath, say, type Locale } from "../../i18n/locales";
import { ACHIEVEMENTS, achievementLabel, applySettings, load, onGame, rankLabel, setSetting, unlock, wipeSave, write, xpBar, rankOf, type Settings } from "../../lib/game";
import { AsciiGhost, AsciiMoth, AsciiRaven, AsciiSpider } from "../ascii/AsciiBits";

function beep() {
  if (!load().settings.sound) return;
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = 440;
  gain.gain.value = 0.03;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.05);
}

export default function GameLayer({ locale }: { locale: Locale }) {
  const [toast, setToast] = useState("");
  const [menu, setMenu] = useState(false);
  const [boot, setBoot] = useState("");
  const [start, setStart] = useState(false);
  const [narrator, setNarrator] = useState("");
  const [settings, setSettings] = useState<Settings>(() => load().settings);
  const [wipeAsk, setWipeAsk] = useState(false);

  useEffect(() => {
    applySettings();
    if (location.pathname.includes("404")) unlock("lost");
    const save = load();
    if (!save.booted) {
      setBoot(say(locale, "INICIALIZANDO EXPEDIENTES… [OK]", "INITIALIZING FILES… [OK]", "ИНИЦИАЛИЗАЦИЯ ДЕЛ… [OK]"));
      const skip = () => {
        const next = load();
        next.booted = true;
        write(next);
        setBoot("");
        if (!next.started) setStart(true);
      };
      const timer = window.setTimeout(skip, 1000);
      window.addEventListener("keydown", skip, { once: true });
      return () => window.clearTimeout(timer);
    }
    if (!save.started) setStart(true);
    if (save.settings.narrator && save.read.length === 0) {
      setNarrator(say(locale, "Llegas tarde, becario. Hay 12 expedientes sobre la mesa.", "You are late, intern. Twelve files are on the desk.", "Ты опоздал, стажёр. На столе двенадцать дел."));
    }
  }, [locale]);

  useEffect(() => {
    const off = onGame("achievement", (detail) => {
      const id = (detail as { id?: string })?.id;
      const item = ACHIEVEMENTS.find((entry) => entry.id === id);
      if (!item) return;
      setToast(say(locale, `LOGRO DESBLOQUEADO — ${achievementLabel(locale, item)}`, `ACHIEVEMENT UNLOCKED — ${achievementLabel(locale, item)}`, `ДОСТИЖЕНИЕ — ${achievementLabel(locale, item)}`));
      beep();
      const previous = document.title;
      document.title = `🏆 (1) FERRAN.LOG`;
      window.setTimeout(() => {
        setToast("");
        document.title = previous;
      }, 2400);
    });
    const onPrint = () => unlock("print");
    window.addEventListener("beforeprint", onPrint);
    const onCopy = (event: ClipboardEvent) => {
      const text = document.getSelection()?.toString() ?? "";
      if (text.length < 80 || !event.clipboardData) return;
      event.clipboardData.setData("text/plain", `${text}\n— copiado de FERRAN.LOG`);
      event.preventDefault();
    };
    document.addEventListener("copy", onCopy);
    const onHide = () => {
      if (document.hidden) document.title = "// señal perdida";
    };
    const onShow = () => {
      if (document.hidden) return;
      const back = document.title;
      document.title = say(locale, "¡pulso detectado!", "pulse detected!", "пульс найден!");
      window.setTimeout(() => {
        if (document.title.startsWith("¡") || document.title.startsWith("pulse")) document.title = back.includes("señal") ? "FERRAN.LOG" : back;
      }, 2000);
    };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("focus", onShow);
    let fav = true;
    const icon = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
    const favTimer = window.setInterval(() => {
      if (!icon || document.hidden) return;
      fav = !fav;
      icon.href = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><circle cx='8' cy='8' r='4' fill='${fav ? "#c41515" : "#222"}'/></svg>`)}`;
    }, 700);
    console.log("  .-\"\"\"\"\"-. \n '  (#) (#)  '   ¿Abriste la consola? Buen instinto.\n  '. vvvvv .'    Escribe help() para ver qué hay.\n    '^^^^^'      FERRAN{la_consola_tambien_es_una_pagina}\n                 trozo-3: l");
    const host = window as unknown as {
      help?: () => void;
      pista?: () => void;
      progreso?: () => void;
      secreto?: () => void;
    };
    host.help = () => {
      unlock("console");
      console.log("help()  pista()  progreso()  secreto()");
    };
    host.pista = () => console.log("pie · alt · ls -la · :root · pista_9");
    host.progreso = () => console.log(`${rankLabel(locale, rankOf(load().xp))}  ${load().xp} XP`);
    host.secreto = () => console.log("03 · 13 · 43");
    const keys: string[] = [];
    const konami = "ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight,b,a";
    let prefix = "";
    const onKey = (event: KeyboardEvent) => {
      const typing = event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement;
      if (event.key === "o" && !typing) {
        event.preventDefault();
        setMenu((open) => !open);
      }
      if (event.key === "Enter" && start) {
        const next = load();
        next.started = true;
        write(next);
        setStart(false);
      }
      if ((event.key === "d" || event.key === "D") && event.shiftKey && !typing) {
        setSetting("flashlight", !load().settings.flashlight);
        setSettings(load().settings);
      }
      if (!typing && event.key === ".") {
        window.location.href = getLocalizedPath(locale, "/blog");
      }
      if (!typing && (event.key === "g" || prefix === "g")) {
        if (event.key === "g") prefix = "g";
        else if (event.key === "b") window.location.href = getLocalizedPath(locale, "/blog");
        else if (event.key === "p") window.location.href = getLocalizedPath(locale, "/projects");
        else prefix = "";
      }
      keys.push(event.key);
      if (keys.slice(-10).join(",") === konami) document.documentElement.dataset.arcade = "1";
      if (event.key === "`") {
        event.preventDefault();
        document.querySelector(".quake")?.classList.toggle("is-open");
      }
    };
    window.addEventListener("keydown", onKey);
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest("a");
      if (!link || link.origin !== location.origin || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const wipe = document.querySelector(".channel");
      if (!(wipe instanceof HTMLElement)) return;
      wipe.hidden = false;
      window.setTimeout(() => {
        wipe.hidden = true;
      }, 200);
    };
    document.addEventListener("click", onClick);
    const fog = document.querySelector<HTMLCanvasElement>("#fog");
    let raf = 0;
    let lastDraw = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stopFog = () => cancelAnimationFrame(raf);
    if (fog && !reducedMotion) {
      const ctx = fog.getContext("2d");
      let mx = -999;
      let my = -999;
      const move = (event: PointerEvent) => {
        mx = event.clientX;
        my = event.clientY;
      };
      window.addEventListener("pointermove", move);
      const draw = (time: number) => {
        if (document.hidden) return;
        raf = requestAnimationFrame(draw);
        if (!ctx || time - lastDraw < 48) return;
        lastDraw = time;
        const w = fog.clientWidth;
        const h = fog.clientHeight;
        if (fog.width !== w || fog.height !== h) {
          fog.width = w;
          fog.height = h;
        }
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = "rgba(0,0,0,0.18)";
        ctx.fillRect(0, 0, w, h);
        const gx = mx < 0 ? w * 0.5 : mx;
        const gy = my < 0 ? h * 0.4 : my;
        const grad = ctx.createRadialGradient(gx, gy + Math.sin(time / 900) * 8, 20, gx, gy, 180);
        grad.addColorStop(0, "rgba(0,0,0,0.55)");
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = "source-over";
      };
      const onFog = () => {
        stopFog();
        if (!document.hidden) raf = requestAnimationFrame(draw);
      };
      document.addEventListener("visibilitychange", onFog);
      raf = requestAnimationFrame(draw);
      const previousCleanup = () => {
        window.removeEventListener("pointermove", move);
        document.removeEventListener("visibilitychange", onFog);
      };
      fog.dataset.bound = "1";
      (fog as HTMLCanvasElement & { release?: () => void }).release = previousCleanup;
    }
    return () => {
      off();
      window.removeEventListener("beforeprint", onPrint);
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("focus", onShow);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      window.clearInterval(favTimer);
      stopFog();
      (fog as HTMLCanvasElement & { release?: () => void } | null)?.release?.();
    };
  }, [locale, start]);

  const saveNow = load();

  return (
    <>
      <canvas id="fog" className="fog" aria-hidden="true" />
      <div className="channel" hidden>CH-05 ░▒▓</div>
      <AsciiMoth />
      <AsciiSpider />
      <AsciiRaven />
      <AsciiGhost />
      <p className="visitor" aria-hidden="true">ERES EL VISITANTE Nº 000043</p>
      {boot && <div className="boot">{boot}</div>}
      {start && <button type="button" className="press-start" onClick={() => { const next = load(); next.started = true; write(next); setStart(false); }}>PRESS ENTER TO START</button>}
      {toast && <p className="toast" role="status">{toast}</p>}
      {narrator && (
        <div className="narrator">
          <p>{narrator}</p>
          <button type="button" onClick={() => setNarrator("")}>▼</button>
          <button type="button" onClick={() => { setSetting("narrator", false); setNarrator(""); }}>×</button>
        </div>
      )}
      {menu && (
        <div className="options" role="dialog" aria-label="OPCIONES">
          <p>OPCIONES</p>
          <label>ANIMACIONES <input type="range" min={0} max={100} value={settings.anim} onChange={(event) => { setSetting("anim", Number(event.target.value)); setSettings(load().settings); }} /></label>
          <label>CRT <input type="checkbox" checked={settings.crt} onChange={(event) => { setSetting("crt", event.target.checked); setSettings(load().settings); }} /></label>
          <label>SONIDO <input type="checkbox" checked={settings.sound} onChange={(event) => { setSetting("sound", event.target.checked); setSettings(load().settings); }} /></label>
          <label>NARRADOR <input type="checkbox" checked={settings.narrator} onChange={(event) => { setSetting("narrator", event.target.checked); setSettings(load().settings); }} /></label>
          <label>DIFICULTAD
            <select value={settings.difficulty} onChange={(event) => { setSetting("difficulty", event.target.value as Settings["difficulty"]); setSettings(load().settings); }}>
              <option value="becario">BECARIO</option>
              <option value="normal">NORMAL</option>
              <option value="veterano">VETERANO</option>
            </select>
          </label>
          <label>TEMA
            <select value={settings.theme} onChange={(event) => { setSetting("theme", event.target.value as Settings["theme"]); setSettings(load().settings); }}>
              <option value="noir">NOIR</option>
              <option value="superhot">SUPERHOT</option>
              <option value="paper">PAPEL</option>
            </select>
          </label>
          <label>CURSOR
            <select value={settings.cursor} onChange={(event) => { setSetting("cursor", event.target.value as Settings["cursor"]); setSettings(load().settings); }}>
              <option value="default">NORMAL</option>
              <option value="mira">MIRA</option>
              <option value="gold">ORO</option>
            </select>
          </label>
          <label>TEXTO GRANDE <input type="checkbox" checked={settings.largeText} onChange={(event) => { setSetting("largeText", event.target.checked); setSettings(load().settings); }} /></label>
          <label>CONTRASTE <input type="checkbox" checked={settings.contrast} onChange={(event) => { setSetting("contrast", event.target.checked); setSettings(load().settings); }} /></label>
          <p>{rankLabel(locale, rankOf(saveNow.xp))} [{xpBar(saveNow.xp)}]</p>
          {!wipeAsk ? <button type="button" onClick={() => setWipeAsk(true)}>BORRAR PROGRESO</button> : <button type="button" onClick={() => { wipeSave(); setWipeAsk(false); setMenu(false); }}>EXPEDIENTES INCINERADOS</button>}
          <button type="button" onClick={() => setMenu(false)}>esc</button>
        </div>
      )}
    </>
  );
}
