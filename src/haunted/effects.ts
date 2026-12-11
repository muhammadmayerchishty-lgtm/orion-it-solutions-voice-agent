export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const easeInOut = (value: number) =>
  value < 0.5 ? 2 * value ** 2 : 1 - 2 * (1 - value) ** 2;
