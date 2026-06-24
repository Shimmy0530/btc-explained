export const fps = 30;

export const sec = (seconds: number) => Math.round(seconds * fps);

export const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));
