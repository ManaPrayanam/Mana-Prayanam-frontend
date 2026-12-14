import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { FONTS, type FontRole } from './src/theme/fonts';
import { fontsHref } from './src/theme/fontsHref';

/**
 * Puts the fonts from src/theme/fonts.ts straight into index.html, so the browser starts
 * downloading them before any script runs and the text never re-flows when they arrive.
 */
function fontsInHtml(): Plugin {
  return {
    name: 'mp-fonts-in-html',
    transformIndexHtml() {
      const vars = (Object.keys(FONTS) as FontRole[])
        .map((role) => `--font-${role}: "${FONTS[role].family}", ${FONTS[role].fallback};`)
        .join(' ');
      return [
        { tag: 'link', attrs: { rel: 'preload', as: 'style', href: fontsHref() }, injectTo: 'head' },
        { tag: 'link', attrs: { id: 'mp-fonts', rel: 'stylesheet', href: fontsHref() }, injectTo: 'head' },
        { tag: 'style', children: `:root { ${vars} }`, injectTo: 'head' },
      ];
    },
  };
}

export default defineConfig({
  plugins: [react(), fontsInHtml()],
  server: { port: 5173 },
});
