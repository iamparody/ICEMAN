// Apr 21 2026 — streamer Kishka chisels open the ice installation, finds "May 15" inside
export const START_TIME = new Date("2026-04-21T00:00:00-05:00").getTime();
export const TARGET_TIME = new Date("2026-05-15T00:00:00-05:00").getTime();

export function getThawProgress(): number {
  const now = Date.now();
  if (now >= TARGET_TIME) return 1;
  if (now <= START_TIME) return 0;
  return (now - START_TIME) / (TARGET_TIME - START_TIME);
}

export function isDropped(): boolean {
  return Date.now() >= TARGET_TIME;
}

export function getBlur(progress: number): number {
  return (1 - progress) * 12;
}

export function getOpacity(progress: number): number {
  return 0.3 + progress * 0.7;
}
