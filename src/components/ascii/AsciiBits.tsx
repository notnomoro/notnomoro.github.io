import { useEffect, useRef, useState } from "react";
import { bindAscii } from "../../lib/asciiClock";
import { unlock } from "../../lib/game";

function useReduced() {
  const [reduced] = useState(() => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  return reduced;
}

export function AsciiEye() {
  const reduced = useReduced();
  const ref = useRef<HTMLPreElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let pupil = 2;
    let blink = false;
    let idle = 0;
    const draw = () => {
      const eye = blink || idle > 20 ? "(-)" : `(${[".", "·", "@", "·", "."][pupil]})`;
      el.textContent = `  ${eye}\n /   \\\n \\___/`;
    };
    draw();
    const move = (event: PointerEvent) => {
      idle = 0;
      const box = el.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      pupil = dx < -80 ? 0 : dx < -20 ? 1 : dx > 80 ? 4 : dx > 20 ? 3 : 2;
      if (!reduced) draw();
    };
    window.addEventListener("pointermove", move);
    const stop = bindAscii((time) => {
      idle += 0.016;
      blink = Math.floor(time / 4000) % 7 === 0 && time % 400 < 120;
      draw();
    });
    return () => {
      window.removeEventListener("pointermove", move);
      stop();
    };
  }, [reduced]);
  return <pre ref={ref} className="ascii-bit eye" aria-hidden="true">{`  (@)\n /   \\\n \\___/`}</pre>;
}

export function AsciiMoth() {
  const reduced = useReduced();
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let x = 40;
    let y = 40;
    let px = 0;
    let py = 0;
    const move = (event: PointerEvent) => {
      px = event.clientX;
      py = event.clientY;
    };
    window.addEventListener("pointermove", move);
    const frames = ["}{", ">{", "}<"];
    let n = 0;
    const stop = bindAscii(() => {
      x += (px - x) * 0.08;
      y += (py - 28 - y) * 0.08;
      n += 1;
      el.style.transform = `translate(${x}px, ${y}px)`;
      el.textContent = frames[Math.floor(n / 8) % frames.length];
    });
    return () => {
      window.removeEventListener("pointermove", move);
      stop();
    };
  }, [reduced]);
  return (
    <button
      ref={ref}
      type="button"
      className="moth"
      aria-label="polilla"
      onClick={() => unlock("moth")}
    >
      {"{"}
    </button>
  );
}

export function AsciiLamp() {
  const reduced = useReduced();
  const ref = useRef<HTMLPreElement>(null);
  useEffect(() => {
    if (reduced) return;
    const frames = [")", "(", "|", "'"];
    let n = 0;
    return bindAscii(() => {
      n += 1;
      if (ref.current) ref.current.textContent = ` ${frames[n % frames.length]}\n/|\\\n |`;
    });
  }, [reduced]);
  return <pre ref={ref} className="ascii-bit lamp" aria-hidden="true">{` )\n/|\\\n |`}</pre>;
}

export function AsciiRadar() {
  const reduced = useReduced();
  const ref = useRef<HTMLPreElement>(null);
  useEffect(() => {
    if (reduced) return;
    const arms = ["|", "/", "-", "\\"];
    let n = 0;
    return bindAscii(() => {
      n += 1;
      const arm = arms[Math.floor(n / 10) % arms.length];
      if (ref.current) ref.current.textContent = ` .-${arm}-.\n(  *  )\n '-..-'`;
    });
  }, [reduced]);
  return <pre ref={ref} className="ascii-bit radar" aria-hidden="true">{` .-|-.\n(  *  )\n '-..-'`}</pre>;
}

const LOCKS = ["[===]", "[ ==]", "[  =]", "[   ]"];

export function AsciiLock({ open }: { open: boolean }) {
  const [frame, setFrame] = useState(open ? 3 : 0);
  useEffect(() => {
    if (!open) return;
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setFrame(Math.min(3, n));
      if (n > 3) window.clearInterval(id);
    }, 90);
    return () => window.clearInterval(id);
  }, [open]);
  return <span className="ascii-lock" aria-hidden="true">{LOCKS[frame]}</span>;
}

export function AsciiSpider() {
  const reduced = useReduced();
  const [drop, setDrop] = useState(-80);
  useEffect(() => {
    if (reduced) return;
    let idle = 0;
    let down = false;
    const move = () => {
      idle = 0;
      down = false;
    };
    window.addEventListener("pointermove", move);
    const id = window.setInterval(() => {
      idle += 1;
      if (idle > 30) down = true;
      setDrop(down ? Math.min(120, idle) : -80);
    }, 1000);
    return () => {
      window.removeEventListener("pointermove", move);
      window.clearInterval(id);
    };
  }, [reduced]);
  if (reduced) return null;
  return <pre className="spider" style={{ top: drop }} aria-hidden="true">{` |\n |\n/\\`}</pre>;
}

export function AsciiRaven() {
  const ref = useRef<HTMLButtonElement>(null);
  const [caw, setCaw] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      el.dataset.look = window.scrollY > 200 ? "down" : "up";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      ref={ref}
      type="button"
      className="raven"
      aria-hidden="true"
      onClick={() => {
        setCaw(true);
        window.setTimeout(() => setCaw(false), 700);
      }}
    >
      {caw ? "caw" : "v>"}
    </button>
  );
}

export function AsciiGhost() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const hour = new Date().getHours();
    setOn(hour < 5);
  }, []);
  if (!on) return null;
  return <p className="ghost" aria-hidden="true">{"~ o ~"} nadie lee los logs…</p>;
}

export function Fingerprint() {
  const ref = useRef<HTMLPreElement>(null);
  useEffect(() => {
    const lines = ["  .-.  ", " (   ) ", "  | |  ", " /   \\ ", " IDENTIDAD VERIFICADA: notnomoro"];
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      if (ref.current) ref.current.textContent = lines.slice(0, n).join("\n");
      if (n >= lines.length) window.clearInterval(id);
    }, 280);
    return () => window.clearInterval(id);
  }, []);
  return <pre ref={ref} className="ascii-bit print" aria-hidden="true" />;
}

export function DialLock() {
  const [code, setCode] = useState(["00", "00", "00"]);
  const [open, setOpen] = useState(false);
  const spin = (index: number) => {
    const next = [...code];
    const value = (Number(next[index]) + 1) % 100;
    next[index] = String(value).padStart(2, "0");
    setCode(next);
    if (next.join("-") === "03-13-43") setOpen(true);
  };
  if (open) {
    return (
      <p className="dial-open">
        <a href="/secreto">CASO 03-13-43</a>
      </p>
    );
  }
  return (
    <p className="dial">
      {code.map((digit, index) => (
        <button key={index} type="button" onClick={() => spin(index)}>{digit}</button>
      ))}
    </p>
  );
}
