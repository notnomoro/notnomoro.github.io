type Job = { tick: (time: number) => void };

const jobs = new Set<Job>();
let frame = 0;
let hidden = false;
let started = false;

function loop(time: number) {
  if (!hidden) {
    jobs.forEach((job) => job.tick(time));
  }
  frame = requestAnimationFrame(loop);
}

function ensure() {
  if (started || typeof window === "undefined") return;
  started = true;
  hidden = document.hidden;
  document.addEventListener("visibilitychange", () => {
    hidden = document.hidden;
  });
  frame = requestAnimationFrame(loop);
}

export function bindAscii(tick: (time: number) => void): () => void {
  ensure();
  const job = { tick };
  jobs.add(job);
  return () => {
    jobs.delete(job);
    if (jobs.size === 0 && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      started = false;
    }
  };
}
