/** Photo file name for an image slot, taken from its caption. Shared with tools/make-photos.py. */
export function photoName(label: string): string {
  return label
    .toLowerCase()
    .replace(/, \d+:\d+$/, '')
    .replace(/, full bleed$/, '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 72)
    .replace(/-$/, '');
}

/** Pixel size each photo is exported at: the largest it is shown, at 2x. */
export function photoSize(ratio: string): [number, number] {
  if (ratio === 'auto') return [2400, 1600];
  const [a, b] = ratio.split('/').map(Number);
  const w = a / b >= 1.6 ? 2400 : a >= b ? 1600 : 1200;
  return [w, Math.round((w * b) / a)];
}
