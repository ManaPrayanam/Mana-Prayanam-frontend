import { FONTS } from './fonts';

/** The Google Fonts stylesheet URL for every font in FONTS (each family loaded once). */
export function fontsHref() {
  const families = Array.from(new Set(Object.values(FONTS).map((f) => f.google)));
  return `https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&')}&display=swap`;
}
