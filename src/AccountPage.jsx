import { useState } from 'react';

export default function AccountPage() {
  const [signedIn, setSignedIn] = useState(false);
  const [plan, setPlan] = useState('free');
  const [email, setEmail] = useState('');

  if (!signedIn) {
    return (
      <section className="section">
        <div className="wrap narrow">
          <h1>Sign in to Cartsmart</h1>
          <p className="lede">Manage your plan, payment and data. Use the same account as the app.</p>
          <form className="form" onSubmit={(e) => { e.preventDefault(); setSignedIn(true); }}>
            <label htmlFor="em">Email</label>
            <input id="em" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@my.easternct.edu" required />
            <label htmlFor="pw">Password</label>
            <input id="pw" type="password" placeholder="Demo only, any password works" required />
            <button className="btn btn--primary" type="submit">Sign in</button>
            <p className="muted">After your password you will get a code by text or authenticator app.</p>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="wrap narrow">
        <h1>Your account</h1>
        <p className="lede">{email || 'demo@cartsmart.app'}</p>

        <div className="panel">
          <h2>Plan</h2>
          {plan === 'free' ? (
            <>
              <p>You are on the Free plan.</p>
              <button className="btn btn--primary" onClick={() => setPlan('premium')}>Upgrade to Premium, $6.99/month</button>
              <p className="muted">Website payments go through Stripe. Your card number never reaches Cartsmart's servers.</p>
            </>
          ) : (
            <>
              <p>You are on Premium. Your next bill is $6.99 on January 1, 2027.</p>
              <button className="btn btn--ghost" onClick={() => setPlan('free')}>Cancel Premium</button>
            </>
          )}
        </div>

        <div className="panel">
          <h2>Privacy</h2>
          <p>We use your location only to find nearby stores. We never sell your data.</p>
          <div className="btn-row">
            <button className="btn btn--ghost">Download my data</button>
            <button className="btn btn--ghost">Delete my account and data</button>
          </div>
        </div>

        <button className="link" onClick={() => setSignedIn(false)}>Sign out</button>
      </div>
    </section>
  );
}
