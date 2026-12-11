export function LogoMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F4BC2C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 17V9l4-4h8l4 4v8" /><circle cx="7.5" cy="17.5" r="2" /><circle cx="16.5" cy="17.5" r="2" />
    </svg>
  );
}

export function StoreButtons({ size = 'md' }: { size?: 'md' | 'lg' }) {
  return (
    <div className={`stores stores-${size}`}>
      <a className="store store-dark" href="#get" aria-label="Download on the App Store">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M11 18h2" /></svg>
        <span><small>Download on the</small><b>App Store</b></span>
      </a>
      <a className="store store-green" href="#get" aria-label="Get it on Google Play">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M5 3.5v17a1 1 0 0 0 1.5.86l14-8.5a1 1 0 0 0 0-1.72l-14-8.5A1 1 0 0 0 5 3.5z" /></svg>
        <span><small>Get it on</small><b>Google Play</b></span>
      </a>
    </div>
  );
}
