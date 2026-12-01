import { useMemo, useState } from 'react';
import ShelfTag from './ShelfTag.jsx';
import { items, stores, storeById, deals, cheapestFor, money } from './data.js';

const starterList = ['chicken', 'tortillas', 'salsa', 'cilantro', 'onions', 'cheese'];

function totals(list) {
  return stores
    .map((s) => {
      let total = 0;
      const missing = [];
      for (const id of list) {
        const it = items.find((i) => i.id === id);
        const p = it.price[s.id];
        if (p == null) missing.push(it.name);
        else total += p;
      }
      return { store: s, total, missing };
    })
    .sort((a, b) => a.total - b.total);
}

export default function AppDemo({ initialScreen = 'home' }) {
  const [screen, setScreen] = useState({ name: initialScreen === 'map' ? 'map' : initialScreen, storeId: 'walmart' });
  const [query, setQuery] = useState('');
  const [list, setList] = useState(starterList);
  const [premium, setPremium] = useState(false);
  const [bigText, setBigText] = useState(false);

  const nav = (name, extra = {}) => setScreen({ name, ...extra });
  const inList = (id) => list.includes(id);
  const toggleItem = (id) => setList((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));

  const tab = ['home', 'results', 'item'].includes(screen.name)
    ? 'home'
    : ['list', 'compare', 'map'].includes(screen.name)
    ? 'list'
    : screen.name === 'deals'
    ? 'deals'
    : 'account';

  return (
    <section className="demo">
      <div className="wrap demo__grid">
        <div className="demo__intro">
          <h1>Try Cartsmart</h1>
          <p className="lede">
            This is a working preview of the mobile app. Search for an item, add it to your list, and see
            which store wins for taco night.
          </p>
          <p>A starter list is already loaded. Try these:</p>
          <ul className="demo__tips">
            <li><button className="link" onClick={() => nav('compare')}>Compare stores for my list</button></li>
            <li><button className="link" onClick={() => nav('map', { storeId: 'walmart' })}>Open the in-store map</button></li>
            <li><button className="link" onClick={() => { setQuery('eggs'); nav('results'); }}>Search for eggs</button></li>
            <li><button className="link" onClick={() => nav('deals')}>See deals</button></li>
          </ul>
          <div className="demo__toggles">
            <label className="switch">
              <input type="checkbox" checked={premium} onChange={(e) => setPremium(e.target.checked)} />
              <span>Preview as a Premium member</span>
            </label>
            <label className="switch">
              <input type="checkbox" checked={bigText} onChange={(e) => setBigText(e.target.checked)} />
              <span>Larger text</span>
            </label>
          </div>
          <p className="hero__note">Demo data only. Prices and aisles are made up.</p>
        </div>

        <div className={'phone' + (bigText ? ' phone--big' : '')}>
          <div className="phone__screen">
            <div className="phone__bar">
              <span>9:41</span>
              <span>Cartsmart</span>
              <span>{premium ? 'Premium' : 'Free'}</span>
            </div>
            <div className="phone__body">
              {screen.name === 'home' && (
                <HomeScreen
                  query={query}
                  setQuery={setQuery}
                  onSearch={() => nav('results')}
                  onPick={(id) => nav('item', { itemId: id })}
                  premium={premium}
                />
              )}
              {screen.name === 'results' && (
                <Results
                  query={query}
                  setQuery={setQuery}
                  onPick={(id) => nav('item', { itemId: id })}
                  inList={inList}
                  toggleItem={toggleItem}
                />
              )}
              {screen.name === 'item' && (
                <ItemDetail
                  item={items.find((i) => i.id === screen.itemId)}
                  inList={inList}
                  toggleItem={toggleItem}
                  back={() => nav(query ? 'results' : 'home')}
                />
              )}
              {screen.name === 'list' && (
                <ListScreen list={list} toggleItem={toggleItem} onCompare={() => nav('compare')} onAdd={() => nav('home')} />
              )}
              {screen.name === 'compare' && (
                <Compare list={list} onMap={(storeId) => nav('map', { storeId })} back={() => nav('list')} />
              )}
              {screen.name === 'map' && (
                <StoreMap list={list} storeId={screen.storeId} setStore={(storeId) => nav('map', { storeId })} back={() => nav('compare')} />
              )}
              {screen.name === 'deals' && <Deals premium={premium} onUpgrade={() => nav('upgrade')} />}
              {screen.name === 'upgrade' && (
                <Upgrade premium={premium} onSubscribe={() => { setPremium(true); nav('deals'); }} />
              )}
              {screen.name === 'account' && (
                <Account premium={premium} bigText={bigText} setBigText={setBigText} onUpgrade={() => nav('upgrade')} />
              )}
            </div>
            <nav className="phone__tabs" aria-label="App tabs">
              {[
                ['home', 'Search'],
                ['list', `List (${list.length})`],
                ['deals', 'Deals'],
                ['account', 'Account'],
              ].map(([id, label]) => (
                <button key={id} className={tab === id ? 'on' : ''} aria-current={tab === id ? 'page' : undefined} onClick={() => nav(id)}>
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}

function SearchBar({ query, setQuery, onSearch }) {
  return (
    <form className="search" onSubmit={(e) => { e.preventDefault(); onSearch && onSearch(); }} role="search">
      <label htmlFor="q" className="sr-only">Search groceries</label>
      <input id="q" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search eggs, rice, coffee…" />
      {onSearch && <button type="submit">Search</button>}
    </form>
  );
}

function HomeScreen({ query, setQuery, onSearch, onPick, premium }) {
  const positions = { aldi: [70, 60], pricechopper: [200, 52], stopshop: [235, 150], walmart: [60, 145] };
  return (
    <div className="scr">
      <SearchBar query={query} setQuery={setQuery} onSearch={onSearch} />
      <div className="nearby">
        <svg viewBox="0 0 300 200" role="img" aria-label="Map of 4 grocery stores near you">
          <rect width="300" height="200" className="nb__bg" />
          <path d="M0 110 Q150 80 300 120" className="nb__road" />
          <path d="M140 0 Q150 100 130 200" className="nb__road" />
          <circle cx="145" cy="100" r="9" className="nb__you" />
          <text x="145" y="124" textAnchor="middle" className="nb__label">You</text>
          {stores.map((s) => (
            <g key={s.id}>
              <circle cx={positions[s.id][0]} cy={positions[s.id][1]} r="7" className="nb__store" />
              <text x={positions[s.id][0]} y={positions[s.id][1] - 12} textAnchor="middle" className="nb__label">{s.name}</text>
            </g>
          ))}
        </svg>
        <p className="muted">{stores.length} stores within 5 miles</p>
      </div>
      {!premium && <div className="ad">Ad: Fresh flowers at Price Chopper this week</div>}
      <h3 className="scr__h">Popular near ECSU</h3>
      <ul className="rows">
        {['eggs', 'milk', 'rice', 'bananas'].map((id) => {
          const it = items.find((i) => i.id === id);
          const best = cheapestFor(it);
          return (
            <li key={id}>
              <button className="row" onClick={() => onPick(id)}>
                <span>{it.name}<small>{it.size}</small></span>
                <span className="row__price">{money(best.price)}<small>{best.store.name}</small></span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Results({ query, setQuery, onPick, inList, toggleItem }) {
  const q = query.trim().toLowerCase();
  const found = items
    .filter((i) => !q || i.name.toLowerCase().includes(q) || i.cat.toLowerCase().includes(q))
    .map((i) => ({ item: i, best: cheapestFor(i) }))
    .sort((a, b) => a.best.price - b.best.price);
  return (
    <div className="scr">
      <SearchBar query={query} setQuery={setQuery} />
      <p className="muted">{found.length} {found.length === 1 ? 'item' : 'items'}, lowest nearby price first</p>
      {found.length === 0 && <p>No items match “{query}”. Try a simpler word, like “cheese”.</p>}
      <ul className="rows">
        {found.map(({ item, best }) => (
          <li key={item.id} className="row row--split">
            <button className="row__main" onClick={() => onPick(item.id)}>
              <span>{item.name}<small>{item.size}</small></span>
              <span className="row__price">{money(best.price)}<small>{best.store.name}</small></span>
            </button>
            <button className={'add' + (inList(item.id) ? ' add--on' : '')} onClick={() => toggleItem(item.id)} aria-label={(inList(item.id) ? 'Remove ' : 'Add ') + item.name}>
              {inList(item.id) ? '✓' : '+'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ItemDetail({ item, inList, toggleItem, back }) {
  const best = cheapestFor(item);
  return (
    <div className="scr">
      <button className="back" onClick={back}>Back</button>
      <h2 className="scr__title">{item.name}</h2>
      <p className="muted">{item.size}</p>
      <div className="tags-grid">
        {stores.map((s) => (
          <ShelfTag key={s.id} compact store={s.name} price={item.price[s.id]} missing={item.price[s.id] == null} best={best.store.id === s.id} />
        ))}
      </div>
      <button className="btn btn--primary btn--full" onClick={() => toggleItem(item.id)}>
        {inList(item.id) ? 'Remove from list' : 'Add to list'}
      </button>
    </div>
  );
}

function ListScreen({ list, toggleItem, onCompare, onAdd }) {
  return (
    <div className="scr">
      <h2 className="scr__title">Shopping list</h2>
      {list.length === 0 ? (
        <>
          <p>Your list is empty. Search for an item to add it.</p>
          <button className="btn btn--primary btn--full" onClick={onAdd}>Search items</button>
        </>
      ) : (
        <>
          <ul className="rows">
            {list.map((id) => {
              const it = items.find((i) => i.id === id);
              const best = cheapestFor(it);
              return (
                <li key={id} className="row row--split">
                  <div className="row__main">
                    <span>{it.name}<small>{it.size}</small></span>
                    <span className="row__price">{money(best.price)}<small>{best.store.name}</small></span>
                  </div>
                  <button className="add add--on" onClick={() => toggleItem(id)} aria-label={'Remove ' + it.name}>✕</button>
                </li>
              );
            })}
          </ul>
          <button className="btn btn--primary btn--full" onClick={onCompare}>Compare stores</button>
        </>
      )}
    </div>
  );
}

function Compare({ list, onMap, back }) {
  const rows = useMemo(() => totals(list), [list]);
  const complete = rows.filter((r) => r.missing.length === 0);
  const oneStop = complete[0];
  return (
    <div className="scr">
      <button className="back" onClick={back}>Back to list</button>
      <h2 className="scr__title">Store comparison</h2>
      <p className="muted">{list.length} items on your list</p>
      {oneStop && (
        <div className="winner">
          <p>One store has everything</p>
          <strong>{oneStop.store.name}</strong>
          <span className="winner__total">{money(oneStop.total)}</span>
          <button className="btn btn--tag btn--full" onClick={() => onMap(oneStop.store.id)}>Open in-store map</button>
        </div>
      )}
      <ul className="rows">
        {rows.map((r) => (
          <li key={r.store.id}>
            <button className="row" onClick={() => onMap(r.store.id)}>
              <span>
                {r.store.name}
                <small>
                  {r.missing.length ? `Missing ${r.missing.join(', ')}` : 'Has everything'} · {r.store.miles} mi
                </small>
              </span>
              <span className="row__price">{money(r.total)}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StoreMap({ list, storeId, setStore, back }) {
  const store = storeById[storeId];
  const here = list
    .map((id) => items.find((i) => i.id === id))
    .filter((it) => it.aisle[storeId] != null)
    .sort((a, b) => a.aisle[storeId] - b.aisle[storeId]);
  const missing = list.map((id) => items.find((i) => i.id === id)).filter((it) => it.aisle[storeId] == null);
  const lit = new Set(here.map((it) => it.aisle[storeId]));
  const n = store.aisles;
  const w = 280 / n;
  return (
    <div className="scr">
      <button className="back" onClick={back}>Back to comparison</button>
      <h2 className="scr__title">{store.name} map</h2>
      <label className="muted" htmlFor="storepick">Store</label>
      <select id="storepick" value={storeId} onChange={(e) => setStore(e.target.value)}>
        {stores.map((s) => <option key={s.id} value={s.id}>{s.name}, {s.town}</option>)}
      </select>
      <svg className="storemap" viewBox="0 0 300 190" role="img" aria-label={`Aisles to visit: ${[...lit].join(', ')}`}>
        <rect x="2" y="2" width="296" height="186" rx="6" className="mm__floor" />
        {Array.from({ length: n }, (_, i) => (
          <g key={i}>
            <rect x={12 + i * w} y="34" width={w * 0.62} height="118" rx="2" className={lit.has(i + 1) ? 'mm__aisle mm__aisle--on' : 'mm__aisle'} />
            <text x={12 + i * w + w * 0.31} y="26" textAnchor="middle" className="mm__label">{i + 1}</text>
          </g>
        ))}
        <text x="150" y="178" textAnchor="middle" className="mm__label">Entrance</text>
      </svg>
      <h3 className="scr__h">Your route</h3>
      <ol className="route">
        {here.map((it) => (
          <li key={it.id}><span className="route__aisle">Aisle {it.aisle[storeId]}</span>{it.name}</li>
        ))}
      </ol>
      {missing.length > 0 && <p className="muted">Not carried here: {missing.map((m) => m.name).join(', ')}</p>}
    </div>
  );
}

function Deals({ premium, onUpgrade }) {
  return (
    <div className="scr">
      <h2 className="scr__title">Deals</h2>
      <ul className="deals">
        {deals.map((d) => {
          const locked = d.premium && !premium;
          return (
            <li key={d.id} className={'deal' + (locked ? ' deal--locked' : '')}>
              <div className="deal__meta">
                {storeById[d.store].name}
                {d.sponsored && <span className="pill">Sponsored</span>}
                {d.premium && <span className="pill pill--premium">Premium</span>}
              </div>
              <p>{locked ? 'Exclusive deal for Premium members' : d.title}</p>
            </li>
          );
        })}
      </ul>
      {!premium && <button className="btn btn--primary btn--full" onClick={onUpgrade}>Unlock exclusive deals</button>}
    </div>
  );
}

function Upgrade({ premium, onSubscribe }) {
  return (
    <div className="scr">
      <h2 className="scr__title">Cartsmart Premium</h2>
      <p className="plan__price">$6.99<span>/month</span></p>
      <ul className="checks">
        <li>Exclusive in-store deals</li>
        <li>Price drop alerts</li>
        <li>No ads</li>
      </ul>
      {premium ? (
        <p>You are a Premium member.</p>
      ) : (
        <>
          <button className="btn btn--primary btn--full" onClick={onSubscribe}>Subscribe with Apple Pay</button>
          <button className="btn btn--ghost btn--full" onClick={onSubscribe}>Subscribe with Google Pay</button>
          <p className="muted">Billed monthly through your app store. Cancel any time. Demo only, no charge.</p>
        </>
      )}
    </div>
  );
}

function Account({ premium, bigText, setBigText, onUpgrade }) {
  return (
    <div className="scr">
      <h2 className="scr__title">Account and settings</h2>
      <ul className="rows">
        <li className="row"><span>Plan</span><span>{premium ? 'Premium' : 'Free'}</span></li>
        <li className="row"><span>Location</span><span>Allowed while using</span></li>
        <li className="row"><span>Two-step sign-in</span><span>On</span></li>
        <li className="row">
          <label htmlFor="bt">Larger text</label>
          <input id="bt" type="checkbox" checked={bigText} onChange={(e) => setBigText(e.target.checked)} />
        </li>
      </ul>
      {!premium && <button className="btn btn--primary btn--full" onClick={onUpgrade}>Upgrade to Premium</button>}
      <button className="btn btn--ghost btn--full">Report a wrong price</button>
      <button className="btn btn--ghost btn--full">Delete my account and data</button>
    </div>
  );
}
