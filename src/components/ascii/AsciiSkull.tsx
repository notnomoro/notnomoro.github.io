// AsciiSkull.jsx — calavera ASCII de densidad ($ S I i :) que abre y cierra la boca.
// Generada por código (gen.py): silueta sombreada -> celdas 2x2 -> rampa de densidad + caracteres de contorno.
// Uso en Astro:  <AsciiSkull client:visible trigger="loop" />  ·  trigger: "loop" | "hover" | "click"
import { useEffect, useRef, useState } from "react";

// 0 = cerrada … 4 = abierta del todo. Todas con la misma altura para que no salte el layout.
const FRAMES = [
  "                .____SI____,\n             _d$$$$$$$$$$$$$SL_\n          .d$$$$$$$$$$$$$$$$$SSSL,\n        .d$$$$$$$$$$$$$$$$$$SiSSSIL\n       .$$$$$$$$$$$$$$$$$$$$IiSSSSIi,\n      .$$$$$$$$$$$$$$$$$$$$$$I7SSIIIi,\n     .$$$$$$$$$$$$$$$$$$$$$$SiISSIIii:\n     d$$$$$$$$$$$$$$$$$$$$$$SSSSIIIii:j\n     $$$$$$$$$$$$$$$$$$$$$$SSSSIIIii:::\n    l$$$$$$$$$$$$$$$$$$$$SSSSSIIIiii:::\n    l$$$$$$$$$$$$$$$$$$SSSSSIIIIiii::::\n    'SSSS$$$$$$$$$$$$SSSSSSIIIIii::::::\n     7iiiS$$$$$$$$$$SSSSSSIIIIiii:::`'`\n     ':iiiS$$S\"\"\"\"S$$$$SSI\"\"\"\"7ii::\n      'iiiSS`      \"S$$S\"      '7:L\n       iiI$j    *   l$$?    *   'i:\n       iiS$L        S$$S,       di:,\n       7S$$$$__,.__S$$$$S__  ._dii::,\n       '7$$$$$$$$$$$$?7SSSSIIIiii::\"\n         '$$SIIISS$S?  7SIIi::::::\n          ISIiiiiIS?    7Ii:::::::\n          'Ii::::iiL .,  ?\"\"\"\"\"::`\n           :? SS SS SS IS IS IS::\n           :I $$ $$ SS SS SS SS::\n           iS $$j$$j$$ $$ $$ SS::\n           I$_$$L$$L$$L$$LSS_II::\n           l$$$$$$$SSSSSSIIIiii:`\n            7SSSSSSSSIIIIiiii::`\n             \"7IIIIIiiiiii:::?\"\n                \"7::::::::?\"\n\n\n\n",
  "                .____SI____,\n             _d$$$$$$$$$$$$$SL_\n          .d$$$$$$$$$$$$$$$$$SSSL,\n        .d$$$$$$$$$$$$$$$$$$SiSSSIL\n       .$$$$$$$$$$$$$$$$$$$$IiSSSSIi,\n      .$$$$$$$$$$$$$$$$$$$$$$I7SSIIIi,\n     .$$$$$$$$$$$$$$$$$$$$$$SiISSIIii:\n     d$$$$$$$$$$$$$$$$$$$$$$SSSSIIIii:j\n     $$$$$$$$$$$$$$$$$$$$$$SSSSIIIii:::\n    l$$$$$$$$$$$$$$$$$$$$SSSSSIIIiii:::\n    l$$$$$$$$$$$$$$$$$$SSSSSIIIIiii::::\n    'SSSS$$$$$$$$$$$$SSSSSSIIIIii::::::\n     7iiiS$$$$$$$$$$SSSSSSIIIIiii:::`'`\n     ':iiiS$$S\"\"\"\"S$$$$SSI\"\"\"\"7ii::\n      'iiiSS`      \"S$$S\"      '7:L\n       iiI$j    *   l$$?    *   'i:\n       iiS$L        S$$S,       di:,\n       7S$$$$__,.__S$$$$S__  ._dii::,\n       '7$$$$$$$$$$$$?7SSSSIIIiii::\"\n         '$$SIIISS$S?  7SIIi::::::\n          ISIiiiiIS?    7Ii:::::::\n          'Ii::::iiL .,  ?\"\"\"\"\"::`\n           :? SS SS SS IS IS IS::\n           :j SS SS SS SS SS SS7:\n           :I __ __ __ __ __ __d:\n           iS $$j$$j$$ $$ $$ SS::\n           I$_$$L$$L$$L$$LSS_II::\n           l$$$$$$$SSSSSSIIIiii:`\n            7SSSSSSSSIIIIiiii::`\n             \"7IIIIIiiiiii:::?\"\n                \"7::::::::?\"\n\n\n",
  "                .____SI____,\n             _d$$$$$$$$$$$$$SL_\n          .d$$$$$$$$$$$$$$$$$SSSL,\n        .d$$$$$$$$$$$$$$$$$$SiSSSIL\n       .$$$$$$$$$$$$$$$$$$$$IiSSSSIi,\n      .$$$$$$$$$$$$$$$$$$$$$$I7SSIIIi,\n     .$$$$$$$$$$$$$$$$$$$$$$SiISSIIii:\n     d$$$$$$$$$$$$$$$$$$$$$$SSSSIIIii:j\n     $$$$$$$$$$$$$$$$$$$$$$SSSSIIIii:::\n    l$$$$$$$$$$$$$$$$$$$$SSSSSIIIiii:::\n    l$$$$$$$$$$$$$$$$$$SSSSSIIIIiii::::\n    'SSSS$$$$$$$$$$$$SSSSSSIIIIii::::::\n     7iiiS$$$$$$$$$$SSSSSSIIIIiii:::`'`\n     ':iiiS$$S\"\"\"\"S$$$$SSI\"\"\"\"7ii::\n      'iiiSS`      \"S$$S\"      '7:L\n       iiI$j    *   l$$?    *   'i:\n       iiS$L        S$$S,       di:,\n       7S$$$$__,.__S$$$$S__  ._dii::,\n       '7$$$$$$$$$$$$?7SSSSIIIiii::\"\n         '$$SIIISS$S?  7SIIi::::::\n          ISIiiiiIS?    7Ii:::::::\n          'Ii::::iiL .,  ?\"\"\"\"\"::`\n           :? SS SS SS IS IS IS::\n           :j SS SS SS SS SS SS7:\n           :j                  l:\n           :I __ __ __ __ __ __d:\n           iS $$j$$j$$ $$ $$ SS::\n           I$_$$L$$L$$L$$LSS_II::\n           l$$$$$$$SSSSSSIIIiii:`\n            7SSSSSSSSIIIIiiii::`\n             \"7IIIIIiiiiii:::?\"\n                \"7::::::::?\"\n\n",
  "                .____SI____,\n             _d$$$$$$$$$$$$$SL_\n          .d$$$$$$$$$$$$$$$$$SSSL,\n        .d$$$$$$$$$$$$$$$$$$SiSSSIL\n       .$$$$$$$$$$$$$$$$$$$$IiSSSSIi,\n      .$$$$$$$$$$$$$$$$$$$$$$I7SSIIIi,\n     .$$$$$$$$$$$$$$$$$$$$$$SiISSIIii:\n     d$$$$$$$$$$$$$$$$$$$$$$SSSSIIIii:j\n     $$$$$$$$$$$$$$$$$$$$$$SSSSIIIii:::\n    l$$$$$$$$$$$$$$$$$$$$SSSSSIIIiii:::\n    l$$$$$$$$$$$$$$$$$$SSSSSIIIIiii::::\n    'SSSS$$$$$$$$$$$$SSSSSSIIIIii::::::\n     7iiiS$$$$$$$$$$SSSSSSIIIIiii:::`'`\n     ':iiiS$$S\"\"\"\"S$$$$SSI\"\"\"\"7ii::\n      'iiiSS`      \"S$$S\"      '7:L\n       iiI$j    *   l$$?    *   'i:\n       iiS$L        S$$S,       di:,\n       7S$$$$__,.__S$$$$S__  ._dii::,\n       '7$$$$$$$$$$$$?7SSSSIIIiii::\"\n         '$$SIIISS$S?  7SIIi::::::\n          ISIiiiiIS?    7Ii:::::::\n          'Ii::::iiL .,  ?\"\"\"\"\"::`\n           :? SS SS SS IS IS IS::\n           :j SS SS SS SS SS SS7:\n           :j                  l:\n           :j                  l:\n           :I __ __ __ __ __ __d:\n           iS $$j$$j$$ $$ $$ SS::\n           I$_$$L$$L$$L$$LSS_II::\n           l$$$$$$$SSSSSSIIIiii:`\n            7SSSSSSSSIIIIiiii::`\n             \"7IIIIIiiiiii:::?\"\n                \"7::::::::?\"\n",
  "                .____SI____,\n             _d$$$$$$$$$$$$$SL_\n          .d$$$$$$$$$$$$$$$$$SSSL,\n        .d$$$$$$$$$$$$$$$$$$SiSSSIL\n       .$$$$$$$$$$$$$$$$$$$$IiSSSSIi,\n      .$$$$$$$$$$$$$$$$$$$$$$I7SSIIIi,\n     .$$$$$$$$$$$$$$$$$$$$$$SiISSIIii:\n     d$$$$$$$$$$$$$$$$$$$$$$SSSSIIIii:j\n     $$$$$$$$$$$$$$$$$$$$$$SSSSIIIii:::\n    l$$$$$$$$$$$$$$$$$$$$SSSSSIIIiii:::\n    l$$$$$$$$$$$$$$$$$$SSSSSIIIIiii::::\n    'SSSS$$$$$$$$$$$$SSSSSSIIIIii::::::\n     7iiiS$$$$$$$$$$SSSSSSIIIIiii:::`'`\n     ':iiiS$$S\"\"\"\"S$$$$SSI\"\"\"\"7ii::\n      'iiiSS`      \"S$$S\"      '7:L\n       iiI$j    *   l$$?    *   'i:\n       iiS$L        S$$S,       di:,\n       7S$$$$__,.__S$$$$S__  ._dii::,\n       '7$$$$$$$$$$$$?7SSSSIIIiii::\"\n         '$$SIIISS$S?  7SIIi::::::\n          ISIiiiiIS?    7Ii:::::::\n          'Ii::::iiL .,  ?\"\"\"\"\"::`\n           :? SS SS SS IS IS IS::\n           :j SS SS SS SS SS SS7:\n           :j                  l:\n           :j                  l:\n           :j                  l:\n           :I __ __ __ __ __ __d:\n           iS $$j$$j$$ $$ $$ SS::\n           I$_$$L$$L$$L$$LSS_II::\n           l$$$$$$$SSSSSSIIIiii:`\n            7SSSSSSSSIIIIiiii::`\n             \"7IIIIIiiiiii:::?\"\n                \"7::::::::?\""
];

// Mordida: abre rápido, aguanta el grito, cierra con un pequeño rebote.
const SEQ = [0, 1, 2, 3, 4, 4, 4, 4, 3, 2, 1, 0, 1, 0];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const paint = (s: string) => esc(s).replace(/\*/g, '<b class="skull-eye">*</b>');

export default function AsciiSkull({
  trigger = "loop",
  fps = 14,
  every = [2200, 4200],
}: {
  trigger?: "loop" | "hover" | "click";
  fps?: number;
  every?: [number, number];
}) {
  const [i, setI] = useState(0);
  const anim = useRef<ReturnType<typeof setInterval> | null>(null);
  const reduced =
    typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  const bite = () => {
    if (reduced || anim.current) return;
    let k = 0;
    anim.current = setInterval(() => {
      setI(SEQ[k++]);
      if (k >= SEQ.length) { clearInterval(anim.current ?? undefined); anim.current = null; }
    }, 1000 / fps);
  };

  useEffect(() => {
    const onBite = () => bite();
    window.addEventListener("skull-bite", onBite);
    if (trigger !== "loop" || reduced) {
      return () => window.removeEventListener("skull-bite", onBite);
    }
    let timer = 0;
    const loop = () => {
      bite();
      timer = window.setTimeout(loop, every[0] + Math.random() * (every[1] - every[0]));
    };
    timer = window.setTimeout(loop, 600);
    const onVis = () => {
      if (document.hidden) window.clearTimeout(timer);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.clearTimeout(timer);
      if (anim.current) clearInterval(anim.current);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("skull-bite", onBite);
    };
  }, [trigger, reduced]);

  return (
    <pre
      className="ascii-skull"
      aria-hidden="true"
      onMouseEnter={trigger === "hover" ? bite : undefined}
      onClick={trigger === "click" ? bite : undefined}
      dangerouslySetInnerHTML={{ __html: paint(FRAMES[i] ?? FRAMES[0]) }}
    />
  );
}
