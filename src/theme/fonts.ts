/**
 * Every font on the website is set here, and only here.
 * To change a font, edit the `family`, `fallback` and `google` lines of that role;
 * <FontProvider> loads it from Google Fonts and the whole site picks it up.
 *
 * - body:    paragraphs, buttons, menus, cards
 * - display: headings and the brand name
 * - telugu:  Telugu text (DM Sans has no Telugu letters, so it needs its own font)
 * - plate:   the tall number-plate lettering in "Drive with us"
 */
export type FontRole = 'body' | 'display' | 'telugu' | 'plate';

export type FontSpec = {
  family: string;
  fallback: string;
  /** The family part of a Google Fonts css2 URL, e.g. "DM+Sans:wght@400;700". */
  google: string;
};

const DM_SANS: FontSpec = {
  family: 'DM Sans',
  fallback: 'system-ui, -apple-system, "Segoe UI", sans-serif',
  google: 'DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700;9..40,800',
};

export const FONTS: Record<FontRole, FontSpec> = {
  body: DM_SANS,
  display: DM_SANS,
  telugu: { family: 'Anek Telugu', fallback: 'sans-serif', google: 'Anek+Telugu:wght@500;600;700' },
  plate: { family: 'Saira Condensed', fallback: '"Arial Narrow", sans-serif', google: 'Saira+Condensed:wght@700;800' },
};
