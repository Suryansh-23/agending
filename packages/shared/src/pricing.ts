export function clampPrice(base: number, proposed: number): number {
  const min = base * 0.8
  const max = base * 1.2
  return Math.min(max, Math.max(min, proposed))
}
