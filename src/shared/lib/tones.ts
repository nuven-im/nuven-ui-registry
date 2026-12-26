/**
 * Chart tones: a solid color, a lighter step of the same hue and the diagonal hatch fill
 * made of the two (no transparency, so it reads the same on any surface).
 */
export const TONES = {
  blue: {
    solid: 'hsl(221 83% 53%)',
    light: 'hsl(214 95% 90%)',
    deep: 'hsl(226 71% 40%)',
  },
  green: {
    solid: 'hsl(142 71% 40%)',
    light: 'hsl(141 76% 87%)',
    deep: 'hsl(143 64% 28%)',
  },
  pink: {
    solid: 'hsl(330 81% 56%)',
    light: 'hsl(327 87% 92%)',
    deep: 'hsl(335 78% 42%)',
  },
  orange: {
    solid: 'hsl(25 95% 53%)',
    light: 'hsl(32 98% 88%)',
    deep: 'hsl(17 88% 40%)',
  },
} as const;

export type Tone = keyof typeof TONES;

/** CSS background for a hatched fill in `tone` (stripes `px` apart). */
export const hatch = (tone: Tone, px = 6) =>
  `repeating-linear-gradient(135deg, ${TONES[tone].solid} 0 2px, ${TONES[tone].light} 2px ${px}px)`;
