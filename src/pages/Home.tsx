import { useRef, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import autoImg from '../assets/auto-3d.png';
import bikeImg from '../assets/bike-3d.png';
import bikeSide from '../assets/bike-side.png';
import AutoSide from '../components/AutoSide';
import PhoneDemo from '../components/PhoneDemo';
import Brand from '../components/Brand';
import { StoreButtons } from '../components/Icons';
import { useReveal } from '../components/useReveal';
import { useCleanAnchors } from '../components/useCleanAnchors';

const TICKER = ['Autos', 'Bikes', 'Live tracking', 'Ride code', 'Cash or UPI'];
const HEADLINE = 'Own an auto or a bike? Drive with us.'.split(' ');

export default function Home() {
  useReveal();
  useCleanAnchors();
  const phoneRef = useRef<HTMLDivElement>(null);
  const raf = useRef(0);

  // The phone tilts toward the mouse. Written straight to the element, so no re-render per move.
  const tilt = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      phoneRef.current?.style.setProperty('--ry', `${(-14 + x * 30).toFixed(1)}deg`);
      phoneRef.current?.style.setProperty('--rx', `${(8 - y * 16).toFixed(1)}deg`);
    });
  };
  const untilt = () => {
    cancelAnimationFrame(raf.current);
    phoneRef.current?.style.removeProperty('--ry');
    phoneRef.current?.style.removeProperty('--rx');
  };

  return (
    <div className="page">
      <section className="hero" onMouseMove={tilt} onMouseLeave={untilt}>
        <div className="hero-floor" aria-hidden="true"><div /></div>
        <div className="ring ring-a" aria-hidden="true" />
        <div className="ring ring-b" aria-hidden="true" />

        <header className="nav wrap">
          <a className="brand" href="/"><Brand /></a>
          <nav aria-label="Main" className="nav-links">
            <a href="#how">How it works</a>
            <a href="#rides">Rides</a>
            <a href="#safety">Safety</a>
            <a href="#drive">Drive with us</a>
            <Link className="btn-outline" to="/login">Log in</Link>
            <a className="btn-dark" href="#get">Get the app</a>
          </nav>
        </header>

        <div className="hero-body wrap">
          <p className="pill rise"><span>Live</span>Autos and bikes, now in Eluru</p>
          <h1 className="hero-title rise" style={{ animationDelay: '.1s' }}>
            Everything about your ride,{' '}
            <span className="hl">in the palm of your hand.
              <svg viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true"><path className="draw" pathLength={1} d="M4 14 C 100 2, 260 2, 396 12" /></svg>
            </span>
          </h1>
          <p className="hero-sub rise" style={{ animationDelay: '.2s' }}>Book in seconds, watch your driver come to you, and pay in cash or UPI.</p>
          <div className="rise" style={{ animationDelay: '.3s' }}><StoreButtons /></div>

          <div className="stage">
            <div className="chips">
              <div className="chip bob"><b>Fare before you book</b><p>Auto and bike prices side by side.</p></div>
              <div className="chip bob shift-r" style={{ animationDelay: '-2s' }}><b>Drag to the right gate</b><p>Your pickup address updates as you move the pin.</p></div>
              <div className="chip bob" style={{ animationDelay: '-4s' }}><b>Coupons built in</b><p>Add a code and see the new fare at once.</p></div>
            </div>

            <div className="phone-wrap">
              <div className="phone-shadow" aria-hidden="true" />
              <div className="bob slow"><PhoneDemo ref={phoneRef} /></div>
              <img className="side-auto bob" src={autoImg} alt="" style={{ animationDelay: '-2s' }} />
              <img className="side-bike bob" src={bikeImg} alt="" style={{ animationDelay: '-4s' }} />
            </div>

            <div className="chips">
              <div className="chip bob" style={{ animationDelay: '-1s' }}><b>Live on the road</b><p>Watch your vehicle turn corners toward you.</p></div>
              <div className="chip chip-dark bob shift-l" style={{ animationDelay: '-3s' }}><b>Ride code</b><p>Four digits that start your trip and no one else's.</p></div>
              <div className="chip bob" style={{ animationDelay: '-5s' }}><b>Share and safety</b><p>Send your live trip or get help in one press.</p></div>
            </div>
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div>
          {[0, 1].map((n) => (
            <span key={n} className="ticker-run">
              {TICKER.map((t) => <span key={t}>{t}<i>✦</i></span>)}
              <span className="te">మన ప్రయాణం<i>✦</i></span>
            </span>
          ))}
        </div>
      </div>

      <section id="how" className="how">
        <div className="wrap-narrow">
          <div className="section-head reveal">
            <h2>From pin to pickup in three taps</h2>
            <p>No haggling at the roadside, no guessing where your ride is.</p>
          </div>
          <div className="steps">
            <div className="step step-green lift reveal">
              <span className="step-num" aria-hidden="true">1</span>
              <span className="step-icon tilt-l"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg></span>
              <div><h3>Drop a pin</h3><p>Pick where you are and where you're going. See the fare first.</p></div>
            </div>
            <div className="step step-gold lift reveal" style={{ transitionDelay: '.1s' }}>
              <span className="step-num" aria-hidden="true">2</span>
              <span className="step-icon step-icon-gold tilt-r"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#16241B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12h4l3-8 4 16 3-8h4" /></svg></span>
              <div><h3>Watch it come</h3><p>Your driver moves on the map, with a live arrival time.</p></div>
            </div>
            <div className="step step-ink lift reveal" style={{ transitionDelay: '.2s' }}>
              <span className="step-num" aria-hidden="true">3</span>
              <span className="code-tiles">{['9', '0', '4', '0'].map((d, i) => <span key={i}>{d}</span>)}</span>
              <div><h3>Code, ride, pay</h3><p>Say your ride code to start. Pay in cash or UPI at the end.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="road" aria-label="Autos and bikes on the road">
        <div className="kerb kerb-top" aria-hidden="true" />
        <div className="kerb kerb-bottom" aria-hidden="true" />
        <div className="edge edge-top" aria-hidden="true" />
        <div className="edge edge-bottom" aria-hidden="true" />
        <div className="centre-line" aria-hidden="true" />
        <div className="veh veh-left" aria-hidden="true">
          <span className="veh-shadow" />
          <span className="veh-speed" />
          <img className="veh-body" src={bikeSide} alt="" />
        </div>
        <div className="veh veh-right" aria-hidden="true">
          <span className="veh-shadow" />
          <span className="veh-speed" />
          <AutoSide className="veh-body" />
        </div>
        <p>On the road now · Eluru</p>
      </section>

      <section id="rides" className="rides">
        <div className="wrap-narrow">
          <h2 className="center reveal">Two wheels or three?</h2>
          <div className="ride-cards">
            <div className="ride ride-auto lift reveal">
              <img className="bob" src={autoImg} alt="Green and gold Mana Prayanam auto" />
              <div className="ride-foot"><div><p className="ride-name">Auto</p><p>Up to 3 people, room for bags</p></div><span className="fare">[FROM ₹—]</span></div>
            </div>
            <div className="ride ride-bike lift reveal" style={{ transitionDelay: '.1s' }}>
              <img className="bob" src={bikeImg} alt="Green Mana Prayanam bike" style={{ animationDelay: '-3s' }} />
              <div className="ride-foot"><div><p className="ride-name">Bike</p><p>One rider, fastest through traffic</p></div><span className="fare">[FROM ₹—]</span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="safety" className="safety">
        <div className="wrap-narrow safety-row">
          <div className="radar-col">
            <div className="radar">
              <span className="radar-sweep" aria-hidden="true" />
              <span className="radar-ring" aria-hidden="true" />
              <span className="radar-pulse" aria-hidden="true" />
              <div className="shield"><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg></div>
            </div>
          </div>
          <div className="safety-copy reveal">
            <h2>Safe on every ride, day or night</h2>
            <div className="safety-grid">
              <div className="lift"><b>Know your driver</b><p>Name, rating and number plate before pickup.</p></div>
              <div className="lift"><b>Ride code</b><p>No code, no ride. The trip can't start without you.</p></div>
              <div className="lift"><b>Share your trip</b><p>Family can follow you live until you arrive.</p></div>
              <div className="lift"><b>Safety button</b><p>Help is one press away, the whole ride.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="drive" className="drive">
        <div className="wrap-narrow">
          <div className="plate-swing reveal">
            <div className="plate lift">
              <div className="plate-inner">
                <div className="plate-shine" aria-hidden="true" />
                <div className="plate-ind">
                  <svg className="spin" width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19" fill="none" stroke="#fff" strokeWidth="3" /><circle cx="22" cy="22" r="4" fill="#fff" /><g stroke="#fff" strokeWidth="2"><path d="M22 5v34M5 22h34M10 10l24 24M34 10L10 34" /></g></svg>
                  <span>IND</span>
                </div>
                <div className="plate-body">
                  {['tl', 'tr', 'bl', 'br'].map((p) => <span key={p} className={`bolt bolt-${p}`} aria-hidden="true"><i /></span>)}
                  <div className="plate-copy">
                    <p className="plate-top">
                      <span className="te" lang="te">మాతో నడపండి</span>
                      <span className="plate-tag">AP · 16 ·
                        <span className="flap"><span><span>DRIVE</span><span>EARN</span><span>RIDE</span><span>DRIVE</span></span></span>
                      </span>
                    </p>
                    <h2 aria-label={HEADLINE.join(' ')}>
                      {HEADLINE.map((w, i) => <span key={i} className="stamp" style={{ animationDelay: `${0.35 + i * 0.09}s` }}>{w}</span>)}
                    </h2>
                    <p className="plate-sub">Get ride requests near you, see every pickup on the map, and choose your own hours.</p>
                  </div>
                  <div className="plate-actions">
                    <a className="key key-dark" href="#get">Apply to drive</a>
                    <Link className="key key-outline" to="/login">Driver log in</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="get" className="get">
        <div className="wrap-narrow center reveal">
          <h2 className="get-title">Install once.<br /><span>Ride anytime.</span></h2>
          <p className="get-sub">Sign in with your mobile number. No forms, no cards needed.</p>
          <StoreButtons size="lg" />
          <p className="get-login">Already a partner or on our team? <Link to="/login">Log in on the web</Link></p>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap-narrow footer-row">
          <p className="footer-brand"><Brand dark animate={false} /><span className="te" lang="te">మన ప్రయాణం</span></p>
          <nav aria-label="Legal">
            <a href="#">Privacy policy</a><a href="#">Terms</a><a href="#">Delete account</a><a href="#">Support</a><Link to="/login">Log in</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
