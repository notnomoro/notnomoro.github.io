import { useEffect, useRef } from "react";

const W = 20;
const H = 16;

const COLORS: Record<string, string> = {
  R: "#c41515",
  r: "#ffb0a8",
  o: "#f4efe4",
  "#": "#1a120e",
  g: "#2c241c",
};

const HAT = [
  "........RRRR........",
  ".......RRRRRR.......",
  "......RRRRRRRR......",
];

const FACE = [
  ".......oooooo.......",
  "......oooooooo......",
  "......oooooooo......",
  ".......oo##oo.......",
  "........#oo#........",
  ".......o#oo#o.......",
  "........oooo........",
  ".......gggggg.......",
];

const LOOK: Record<string, string> = {
  mid: "......#R#oo#R#......",
  left: "......R##ooR##......",
  right: "......##Roo##R......",
  shut: "......###oo###......",
};

type Pose = "mid" | "left" | "right" | "shut";

function frame(pose: Pose, steam: number) {
  const eyes = LOOK[pose] ?? LOOK.mid;
  const rows = ["....................", ...HAT, ...FACE.slice(0, 2), eyes, ...FACE.slice(2)];
  const grid = rows.map((line) => line.padEnd(W, ".").slice(0, W).split(""));
  while (grid.length < H) grid.push(Array.from({ length: W }, () => "."));
  if (steam >= 0 && steam < 3) {
    const y = 2 - steam;
    const x = 13;
    if (grid[y] && grid[y][x] === ".") grid[y][x] = "r";
  }
  return grid;
}

export default function PixelMoth({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.imageSmoothingEnabled = false;
    let handle = 0;
    let stopped = false;

    const draw = (time: number) => {
      const beat = Math.floor(time / 700);
      const blink = !reduced && beat % 5 === 4;
      const pose: Pose = blink ? "shut" : (["mid", "left", "mid", "right"] as const)[beat % 4];
      const steam = reduced ? -1 : Math.floor(time / 280) % 5;
      ctx.clearRect(0, 0, W, H);
      frame(pose, steam).forEach((row, y) => {
        row.forEach((ch, x) => {
          const color = COLORS[ch];
          if (!color) return;
          ctx.fillStyle = color;
          ctx.fillRect(x, y, 1, 1);
        });
      });
      if (!stopped && !reduced) handle = window.requestAnimationFrame(draw);
    };

    handle = window.requestAnimationFrame(draw);
    return () => {
      stopped = true;
      window.cancelAnimationFrame(handle);
    };
  }, [reduced]);

  return <canvas ref={ref} className="pixel-moth" width={W} height={H} aria-hidden="true" />;
}
