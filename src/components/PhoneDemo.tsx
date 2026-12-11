import { forwardRef, useEffect, useState } from 'react';

const STEPS = 6; // 5, 4, 3, 2, 1 min, then "Here"

/** The app's live ride screen, drawn in a phone: the bike drives to the pickup on a loop. */
const PhoneDemo = forwardRef<HTMLDivElement>(function PhoneDemo(_props, ref) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setStep((s) => (s + 1) % STEPS), 1500);
    return () => window.clearInterval(id);
  }, []);

  const here = step === STEPS - 1;
  const km = here ? 'At pickup' : `${(1.3 - step * 0.26).toFixed(1)} km`;
  const code = ['9', '0', '4', '0'];

  return (
    <div className="phone" ref={ref} role="img" aria-label="The Mana Prayanam app showing a bike on its way to the pickup">
      <div className="phone-notch" />
      <div className="phone-screen">
        <svg className="phone-map" width="296" height="390" viewBox="0 0 296 390" aria-hidden="true">
          <g stroke="#fff" strokeWidth="12" fill="none"><path d="M-10 92 L310 120" /><path d="M-10 250 L310 232" /><path d="M76 -10 L92 400" /><path d="M212 -10 L204 400" /></g>
          <g stroke="#fff" strokeWidth="5" fill="none"><path d="M-10 172 L310 168" /><path d="M146 -10 L150 400" /></g>
          <rect x="100" y="190" width="40" height="36" rx="6" fill="#D7E8D6" /><rect x="160" y="40" width="36" height="40" rx="6" fill="#D7E8D6" />
          <path className="draw" pathLength={1} d="M 214 92 L 210 160 L 82 172 L 86 292" stroke="#159447" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle className="pin-pulse" cx="86" cy="292" r="20" fill="#159447" opacity=".25" />
          <circle cx="86" cy="292" r="10" fill="#159447" stroke="#fff" strokeWidth="4" />
        </svg>
        <div className="phone-bike" aria-hidden="true">
          <svg width="16" height="30" viewBox="0 0 40 88"><rect x="16.5" y="1.5" width="7" height="19" rx="3.5" fill="#1C211E" /><rect x="16.5" y="70" width="7" height="17" rx="3.5" fill="#1C211E" /><rect x="10.5" y="20" width="19" height="56" rx="8.5" fill="#12803D" /><circle cx="20" cy="44" r="8" fill="#D99A16" /></svg>
        </div>
        <div className="phone-km">{km}</div>
        {here && (
          <div className="phone-toast">
            <span className="phone-toast-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" /></svg></span>
            <span><b>Your bike is here</b><small>Free wait 3:00 at your pickup</small></span>
          </div>
        )}
        <div className="phone-sheet">
          <p className="phone-eyebrow">{here ? 'Your bike is' : 'Your bike arrives in'}</p>
          <p className="phone-eta">{here ? 'Here' : `${5 - step} min`}</p>
          <div className="phone-bar"><div style={{ width: `${Math.round(((step + 1) / STEPS) * 100)}%` }} /></div>
          <div className="phone-code">
            <p>Ride code</p>
            <div>{code.map((d, i) => <span key={i}>{d}</span>)}</div>
          </div>
          <div className="phone-driver"><span>DR</span><p>Your driver · Bike</p></div>
        </div>
      </div>
    </div>
  );
});

export default PhoneDemo;
