import { useEffect } from 'react';

/**
 * In-page links (href="#how", "#get", ...) scroll smoothly to their section
 * without adding "#how" or "#get" to the address bar.
 */
export function useCleanAnchors() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!link) return;
      const id = link.getAttribute('href')!.slice(1);
      e.preventDefault();
      if (!id) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    // If an address arrives with #get, #how and so on, go to that section and tidy the address.
    const tidyHash = (smooth: boolean) => {
      if (!window.location.hash) return;
      document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
      history.replaceState(null, '', window.location.pathname + window.location.search);
    };
    const onHash = () => tidyHash(true);
    document.addEventListener('click', onClick);
    window.addEventListener('hashchange', onHash);
    tidyHash(false);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('hashchange', onHash);
    };
  }, []);
}
