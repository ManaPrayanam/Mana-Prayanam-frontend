import { Link } from 'react-router-dom';
import { LogoMark, StoreButtons } from '../components/Icons';

/** Web log in for drivers and the admin team. Sign-in arrives with the admin panel. */
export default function Login() {
  return (
    <div className="login">
      <header className="nav wrap">
        <Link className="brand" to="/"><span className="brand-mark"><LogoMark /></span>Mana Prayanam</Link>
        <Link className="btn-outline" to="/">Back to home</Link>
      </header>
      <main className="login-main">
        <div className="login-card">
          <h1>Log in</h1>
          <p>Web log in for drivers and the Mana Prayanam team is coming soon. Riders, book and manage your rides in the app.</p>
          <div style={{ marginTop: 28 }}><StoreButtons /></div>
        </div>
      </main>
    </div>
  );
}
