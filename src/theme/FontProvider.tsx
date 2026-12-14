import { useLayoutEffect, type ReactNode } from 'react';
import { FONTS, type FontRole } from './fonts';

const LINK_ID = 'mp-fonts';

/** The Google Fonts stylesheet URL for every font in FONTS (each family loaded once). */
export function fontsHref() {
  const families = Array.from(new Set(Object.values(FONTS).map((f) => f.google)));
  return `https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&')}&display=swap`;
}

/**
 * Global font switch. Loads the fonts named in src/theme/fonts.ts and exposes each role as a
 * CSS variable (--font-body, --font-display, --font-telugu, --font-plate) that styles.css uses.
 */
export default function FontProvider({ children }: { children: ReactNode }) {
  useLayoutEffect(() => {
    const href = fontsHref();
    let link = document.getElementById(LINK_ID) as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.id = LINK_ID;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    if (link.href !== href) link.href = href;

    const root = document.documentElement.style;
    (Object.keys(FONTS) as FontRole[]).forEach((role) => {
      const f = FONTS[role];
      root.setProperty(`--font-${role}`, `"${f.family}", ${f.fallback}`);
    });
  }, []);

  return <>{children}</>;
}
