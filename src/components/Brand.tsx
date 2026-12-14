import { useLayoutEffect, useRef, useState } from 'react';
import autoImg from '../assets/auto-brand.png';
import logoMark from '../assets/logo-mark.png';

const NAME = 'Mana Prayanam';
const DRIVE_MS = 2400;

/**
 * The logo, then "Mana Prayanam" in pixel type. An auto drives across the name and each
 * letter appears as the auto passes it; at the last letter the auto fades away.
 * Runs on page load and again on hover.
 */
export default function Brand({ dark = false }: { dark?: boolean }) {
  const textRef = useRef<HTMLSpanElement>(null);
  const [delays, setDelays] = useState<number[]>([]);
  const [width, setWidth] = useState(0);
  const [run, setRun] = useState(0);

  // Time each letter to the moment the auto's nose reaches it.
  useLayoutEffect(() => {
    const measure = () => {
      const el = textRef.current;
      if (!el) return;
      const total = el.offsetWidth;
      const letters = Array.from(el.children) as HTMLElement[];
      setWidth(total);
      setDelays(letters.map((l) => ((l.offsetLeft + l.offsetWidth / 2) / total) * DRIVE_MS));
    };
    measure();
    document.fonts?.ready.then(measure);
  }, []);

  return (
    <span
      className={`brand-name${dark ? ' brand-name-dark' : ''}`}
      onMouseEnter={() => setRun((r) => r + 1)}
      style={{ ['--drive' as string]: `${DRIVE_MS}ms`, ['--w' as string]: `${width}px` }}
    >
      <img className="brand-logo" src={logoMark} alt="" width={44} height={44} />
      <span className="brand-track" key={run}>
        <span className="brand-text" ref={textRef} aria-label={NAME}>
          {NAME.split('').map((ch, i) => (
            <span key={i} aria-hidden="true" className="brand-letter" style={{ animationDelay: `${delays[i] ?? i * 160}ms` }}>
              {ch === ' ' ? ' ' : ch}
            </span>
          ))}
        </span>
        <img className="brand-auto" src={autoImg} alt="" aria-hidden="true" />
      </span>
    </span>
  );
}
