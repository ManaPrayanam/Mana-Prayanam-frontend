import { useLayoutEffect, type ReactNode } from 'react';
import { FONTS, type FontRole } from './fonts';
import { fontsHref } from './fontsHref';

const LINK_ID = 'mp-fonts';


/**
 * Global font switch. The fonts in src/theme/fonts.ts are written into index.html at build
 * time (see vite.config.ts); this keeps the CSS variables (--font-body, --font-display,
 * --font-telugu, --font-plate) in step while the app runs, e.g. after a hot reload.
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
