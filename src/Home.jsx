import { useState } from 'react';
import ShelfTag from './ShelfTag.jsx';
import { items, stores, cheapestFor } from './data.js';

const heroPicks = ['eggs', 'chicken', 'coffee'];

function HeroCompare() {
  const [pick, setPick] = useState('eggs');
  const item = items.find((i) => i.id === pick);
  const best = cheapestFor(item);
  return (
    <div className="hero__compare">
      <div className="hero__picker" role="group" aria-label="Pick an item to compare">
        {heroPicks.map((id) => {
          const it = items.find((i) => i.id === id);
          return (
            <button
              key={id}
              className={'chip' + (pick === id ? ' chip--on' : '')}
              aria-pressed={pick === id}
              onClick={() => setPick(id)}
            >
              {it.name}
            </button>
          );
        })}
      </div>
      <div className="hero__shelf" key={pick}>
        {stores.map((s, i) => (
          <ShelfTag
            key={s.id}
            store={s.name}
            price={item.price[s.id]}
            size={item.size}
            best={best.store.id === s.id}
            style={{ animationDelay: `${i * 70}ms` }}
          />
        ))}
      </div>
      <p className="hero__note">Sample prices near ECSU and UConn. Demo data only.</p>
    </div>
  );
}

export default function Home({ go }) {
  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <h1>Know which store is cheapest before you leave the house.</h1>
            <p className="lede">
              Cartsmart compares grocery prices at every store near you, finds the one store that has
              your whole list, and shows you which aisle each item is in.
            </p>
            <div className="hero__ctas">
              <button className="btn btn--primary" onClick={() => go('app')}>Try the app demo</button>
              <a className="btn btn--ghost" href="#get">Get the app</a>
            </div>
          </div>
          <HeroCompare />
        </div>
      </section>

      <section className="section" id="how">
        <div className="wrap">
          <h2>How it works</h2>
          <ol className="steps">
            <li>
              <h3>Search what you need</h3>
              <p>Type an item or build a list. Cartsmart finds every grocery store around your location.</p>
            </li>
            <li>
              <h3>See every price side by side</h3>
              <p>Each item shows the price at each nearby store, with the lowest one first.</p>
            </li>
            <li>
              <h3>Pick one trip</h3>
              <p>Store Comparison shows the cheapest store for your whole list and the one store that carries everything.</p>
            </li>
            <li>
              <h3>Walk straight to the aisle</h3>
              <p>The in-store map shows where each item on your list is, so you are in and out.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section section--green" id="maps">
        <div className="wrap split">
          <div>
            <h2>The only price app with in-store maps</h2>
            <p>
              Other apps show flyers or prices. Cartsmart also tells you where the item is once you walk
              in. Your list is sorted in the order you will pass each aisle.
            </p>
            <button className="btn btn--tag" onClick={() => go('app', 'map')}>See the in-store map</button>
          </div>
          <MiniMap />
        </div>
      </section>

      <section className="section" id="everyone">
        <div className="wrap split split--top">
          <h2>Made for anyone who buys groceries</h2>
          <div className="prose">
            <p>
              College students on a budget, new parents and older shoppers all use the same app. Buttons
              are large, text is easy to read and there is a larger-text setting built in.
            </p>
            <p>
              It takes as few taps as possible to get from your shopping list to the cheapest store.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--leaf" id="pricing">
        <div className="wrap">
          <h2>Free to compare. Premium to save more.</h2>
          <div className="plans">
            <div className="plan">
              <h3>Free</h3>
              <p className="plan__price">$0</p>
              <ul>
                <li>Compare prices at every nearby store</li>
                <li>Cheapest store for your whole list</li>
                <li>In-store aisle maps</li>
                <li>Shopping list</li>
                <li>Includes ads</li>
              </ul>
              <button className="btn btn--ghost" onClick={() => go('app')}>Start for free</button>
            </div>
            <div className="plan plan--premium">
              <h3>Premium</h3>
              <p className="plan__price">$6.99<span>/month</span></p>
              <ul>
                <li>Everything in Free</li>
                <li>Exclusive in-store deals</li>
                <li>Price drop alerts on your items</li>
                <li>No ads</li>
                <li>Cancel any time</li>
              </ul>
              <button className="btn btn--primary" onClick={() => go('account')}>Upgrade to Premium</button>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="stores">
        <div className="wrap split split--top">
          <h2>For grocery stores and brands</h2>
          <div className="prose">
            <p>
              Feature your deals in front of shoppers who are planning their trip. Sponsored deals are
              always labeled, and a sponsor is never ranked above a store with a lower price.
            </p>
            <p>Interested in a data partnership or sponsored deals? Email partners@cartsmart.app.</p>
          </div>
        </div>
      </section>

      <section className="section section--rule" id="privacy">
        <div className="wrap split split--top">
          <h2>Your data stays yours</h2>
          <div className="prose">
            <p>
              Cartsmart only uses your location to find nearby stores, and only after you allow it. We
              never sell your personal data, and you can delete your account and data at any time.
            </p>
            <p>
              Payments go through Apple, Google or Stripe, so your card number never touches our servers.
              Accounts support two-step sign-in.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--green" id="get">
        <div className="wrap get">
          <div>
            <h2>Launching first at ECSU and UConn</h2>
            <p>Cartsmart starts in Willimantic and Storrs, then grows to all of Connecticut and New England.</p>
          </div>
          <div className="stores-badges">
            <a className="badge" href="#get" aria-label="Download on the App Store (coming soon)">
              <small>Coming soon on the</small>App Store
            </a>
            <a className="badge" href="#get" aria-label="Get it on Google Play (coming soon)">
              <small>Coming soon on</small>Google Play
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function MiniMap() {
  const list = [1, 3, 9];
  return (
    <svg className="minimap" viewBox="0 0 320 220" role="img" aria-label="Store map with aisles 1, 3 and 9 highlighted">
      <rect x="4" y="4" width="312" height="212" rx="6" className="mm__floor" />
      {Array.from({ length: 10 }, (_, i) => {
        const n = i + 1;
        const on = list.includes(n);
        return (
          <g key={n}>
            <rect x={20 + i * 29} y="40" width="18" height="140" rx="2" className={on ? 'mm__aisle mm__aisle--on' : 'mm__aisle'} />
            <text x={29 + i * 29} y="30" textAnchor="middle" className="mm__label">{n}</text>
          </g>
        );
      })}
      <path d="M160 205 L160 192 L39 192 L39 186 M39 192 L97 192 L97 186 M97 192 L271 192 L271 186" className="mm__path" />
      <text x="160" y="214" textAnchor="middle" className="mm__label">Entrance</text>
    </svg>
  );
}
