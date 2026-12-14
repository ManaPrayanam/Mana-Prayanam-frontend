import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import autoImg from '../assets/auto-brand.png';
import logoMark from '../assets/logo-mark.png';

const NAME = 'Mana Prayanam';
const DRIVE_MS = 2600;

/**
 * The logo, then "Mana Prayanam". An auto drives along the name with its wheels on the
 * text line; each letter appears only once the whole auto has passed it (M first, then a,
 * and so on). After the last letter the auto fades away. Plays on load and again on hover.
 */
export default function Brand({ dark = false, animate = true }: { dark?: boolean; animate?: boolean }) {
  const textRef = useRef<HTMLSpanElement>(null);
  const autoRef = useRef<HTMLImageElement>(null);
  const [layout, setLayout] = useState<{ w: number; base: number; delays: number[] } | null>(null);
  const [run, setRun] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const text = textRef.current;
      const auto = autoRef.current;
      if (!text || !auto) return;
      const w = text.offsetWidth;
      const a = auto.offsetWidth;
      // Where the baseline sits, measured from the bottom of the text box.
      const probe = document.createElement('span');
      probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
      text.appendChild(probe);
      const base = text.getBoundingClientRect().bottom - probe.getBoundingClientRect().top;
      probe.remove();
      // The auto's tail travels from 0 to w; a letter shows when the tail clears its right edge.
      const letters = Array.from(text.querySelectorAll<HTMLElement>('.brand-letter'));
      const delays = letters.map((l) => ((l.offsetLeft + l.offsetWidth + a) / (w + a)) * DRIVE_MS);
      setLayout({ w, base, delays });
    };
    // Wait for the fonts, so the letters are measured in their real font before the drive starts.
    if (document.fonts) document.fonts.ready.then(measure);
    else measure();
  }, []);

  const style = {
    '--drive': `${DRIVE_MS}ms`,
    '--w': `${layout?.w ?? 0}px`,
    '--base': `${layout?.base ?? 4}px`,
  } as CSSProperties;

  // Without the drive (used in the footer): just the logo and the name.
  if (!animate) {
    return (
      <span className={`brand-name${dark ? ' brand-name-dark' : ''}`}>
        <img className="brand-logo" src={logoMark} alt="" width={44} height={44} />
        <span className="brand-text">{NAME}</span>
      </span>
    );
  }

  return (
    <span className={`brand-name${dark ? ' brand-name-dark' : ''}`} onMouseEnter={() => setRun((r) => r + 1)} style={style}>
      <img className="brand-logo" src={logoMark} alt="" width={44} height={44} />
      <span className="brand-track" key={`${run}-${layout ? 1 : 0}`}>
        <span className="brand-text" ref={textRef} aria-label={NAME}>
          {NAME.split('').map((ch, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="brand-letter"
              style={layout ? { animationDelay: `${layout.delays[i]}ms` } : { animationPlayState: 'paused' }}
            >
              {ch === ' ' ? ' ' : ch}
            </span>
          ))}
        </span>
        <img
          ref={autoRef}
          className="brand-auto"
          src={autoImg}
          alt=""
          aria-hidden="true"
          style={layout ? undefined : { animationPlayState: 'paused' }}
        />
      </span>
    </span>
  );
}
