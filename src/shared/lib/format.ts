/** Number and date formatting shared by the admin charts (Turkish locale). */

const MONTHS = [
  'Oca',
  'Şub',
  'Mar',
  'Nis',
  'May',
  'Haz',
  'Tem',
  'Ağu',
  'Eyl',
  'Eki',
  'Kas',
  'Ara',
];

export const shortDay = (iso: string) => {
  const [, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[(m ?? 1) - 1]}`;
};

export const formatNumber = (n: number) =>
  new Intl.NumberFormat('tr-TR').format(n);

/** A round upper bound for the y axis (1, 2, 5 × 10^n). */
export function niceMax(value: number) {
  if (value <= 4) return 4;
  const exp = 10 ** Math.floor(Math.log10(value));
  const f = value / exp;
  const nice = f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10;
  return nice * exp;
}

/** 0.4567 → "%46" (Turkish puts the sign first). */
export const formatPercent = (ratio: number) => `%${Math.round(ratio * 100)}`;
