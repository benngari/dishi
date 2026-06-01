import React, { useState, useEffect, useRef } from 'react';
import meals from './meals';
import './App.css';

const TABS = ['Spinner', 'My Picks', 'Full Menu', 'Budget'];
const TIMES = ['All', 'Breakfast', 'Lunch', 'Supper', 'Snack'];

function getFillingColor(level) {
  if (level === 'Very High') return '#3ecf8e';
  if (level === 'High') return '#a0d96b';
  if (level === 'Medium') return '#f0a500';
  return '#888';
}

function getProteinColor(level) {
  if (level === 'Very High') return '#3ecf8e';
  if (level === 'High') return '#7ecee8';
  if (level === 'Medium') return '#f0a500';
  return '#888';
}

// ---- SPINNER TAB ----
function SpinnerTab({ picks, onSave }) {
  const [timeFilter, setTimeFilter] = useState('All');
  const [currentMeal, setCurrentMeal] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const [spunOnce, setSpunOnce] = useState(false);
  const timeoutRef = useRef(null);

  const filtered = timeFilter === 'All' ? meals : meals.filter(m => m.time === timeFilter);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setCurrentMeal(null);
    let count = 0;
    const maxCount = 14 + Math.floor(Math.random() * 8);
    const interval = setInterval(() => {
      const r = filtered[Math.floor(Math.random() * filtered.length)];
      setCurrentMeal(r);
      count++;
      if (count >= maxCount) {
        clearInterval(interval);
        setSpinning(false);
        setSpunOnce(true);
      }
    }, 100);
    timeoutRef.current = interval;
  };

  const respin = () => { setCurrentMeal(null); setSpunOnce(false); spin(); };

  const share = () => {
    if (!currentMeal) return;
    const text = `Dishi says: ${currentMeal.emoji} ${currentMeal.name} — Ksh ${currentMeal.cost}. Get yours at ${currentMeal.where}. 🍽️ campus comrades check dishi!`;
    if (navigator.share) {
      navigator.share({ title: 'Dishi Pick', text });
    } else {
      navigator.clipboard.writeText(text);
      alert('Copied to clipboard!');
    }
  };

  const alreadySaved = currentMeal && picks.some(p => p.id === currentMeal.id && p.savedAt === picks.find(x => x.id === currentMeal.id)?.savedAt);

  return (
    <div className="tab-content">
      {/* Time filter */}
      <div className="chip-row">
        {TIMES.map(t => (
          <button
            key={t}
            className={`chip ${timeFilter === t ? 'chip-active' : ''}`}
            onClick={() => setTimeFilter(t)}
          >{t}</button>
        ))}
      </div>

      {/* Spin button */}
      <div className="spin-center">
        <button className={`spin-btn ${spinning ? 'spinning' : ''}`} onClick={spin} disabled={spinning}>
          <span className="spin-icon">{spinning ? '⟳' : '🍽️'}</span>
          <span>{spinning ? 'Picking...' : 'Spin for a Meal'}</span>
        </button>
      </div>

      {/* Meal card */}
      {currentMeal && !spinning && (
        <div className="meal-card pop-in">
          <div className="meal-emoji-big">{currentMeal.emoji}</div>
          <h2 className="meal-name">{currentMeal.name}</h2>
          <div className="meal-time-badge">{currentMeal.time}</div>

          <div className="meal-stats">
            <div className="stat">
              <span className="stat-label">Est. Cost</span>
              <span className="stat-val accent">Ksh {currentMeal.cost}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Where to Get</span>
              <span className="stat-val">{currentMeal.where}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Filling Level</span>
              <span className="stat-val" style={{ color: getFillingColor(currentMeal.filling) }}>{currentMeal.filling}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Protein</span>
              <span className="stat-val" style={{ color: getProteinColor(currentMeal.protein) }}>{currentMeal.protein}</span>
            </div>
          </div>

          <div className="meal-actions">
            <button className="action-btn outline" onClick={respin}>↺ Respin</button>
            <button
              className="action-btn filled"
              onClick={() => onSave(currentMeal)}
            >＋ Save Pick</button>
            <button className="action-btn outline" onClick={share}>⬆ Share</button>
          </div>
        </div>
      )}

      {!spunOnce && !spinning && (
        <p className="hint">Tap the button above to get your meal suggestion!</p>
      )}

      {/* Tips */}
      <div className="tips-box">
        <h3 className="tips-title">💡 Comrade Money Tips</h3>
        <ul className="tips-list">
          <li>Cook githeri in bulk on Sunday — eat it through Monday/Tuesday.</li>
          <li>Ndengu cooks fast and costs the least per protein gram.</li>
          <li>Pair ugali with sukuma wiki — under Ksh 80 anywhere near campus.</li>
          <li>Mandazi + chai for breakfast keeps you going until 1pm.</li>
          <li>Avoid hotel meals mid-week — mama mboga is 30–50% cheaper.</li>
          <li>Track your picks in the "My Picks" tab to spot spending patterns.</li>
          <li>Boil eggs in bulk — cheapest protein for exam season.</li>
          <li>Ask canteen for githeri bila nyama to save 20–30 bob.</li>
        </ul>
      </div>
    </div>
  );
}

// ---- MY PICKS TAB ----
function MyPicksTab({ picks, onClear, onRemove }) {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? picks : picks.filter(p => p.time === filter);
  const total = filtered.reduce((s, p) => s + p.cost, 0);

  return (
    <div className="tab-content">
      <div className="picks-header">
        <h2 className="section-title">Today's Picks</h2>
        {picks.length > 0 && (
          <button className="clear-btn" onClick={onClear}>Clear All</button>
        )}
      </div>

      <div className="chip-row">
        {TIMES.map(t => (
          <button
            key={t}
            className={`chip ${filter === t ? 'chip-active' : ''}`}
            onClick={() => setFilter(t)}
          >{t}</button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span>🍽️</span>
          <p>No picks yet, comrade.<br />Go spin something!</p>
        </div>
      ) : (
        <>
          <div className="picks-list">
            {filtered.map((pick, i) => (
              <div key={i} className="pick-item slide-up">
                <span className="pick-emoji">{pick.emoji}</span>
                <div className="pick-info">
                  <span className="pick-name">{pick.name}</span>
                  <span className="pick-meta">{pick.time} • {pick.where}</span>
                </div>
                <span className="pick-cost">Ksh {pick.cost}</span>
                <button className="remove-btn" onClick={() => onRemove(i)}>×</button>
              </div>
            ))}
          </div>
          <div className="picks-total">
            <span>Total Spent</span>
            <span className="total-val">Ksh {total}</span>
          </div>
        </>
      )}
    </div>
  );
}

// ---- FULL MENU TAB ----
function FullMenuTab() {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const filtered = meals
    .filter(m => filter === 'All' || m.time === filter)
    .filter(m => m.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="tab-content">
      <input
        className="search-input"
        placeholder="🔍  Search meals..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div className="chip-row">
        {TIMES.map(t => (
          <button
            key={t}
            className={`chip ${filter === t ? 'chip-active' : ''}`}
            onClick={() => setFilter(t)}
          >{t}</button>
        ))}
      </div>
      <div className="menu-grid">
        {filtered.map(meal => (
          <div key={meal.id} className="menu-item">
            <span className="menu-emoji">{meal.emoji}</span>
            <div className="menu-info">
              <span className="menu-name">{meal.name}</span>
              <span className="menu-where">{meal.where}</span>
            </div>
            <div className="menu-right">
              <span className="menu-cost">Ksh {meal.cost}</span>
              <span className="menu-badge">{meal.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---- BUDGET TAB ----
function BudgetTab({ picks }) {
  const [budget, setBudget] = useState('');
  const [savedBudget, setSavedBudget] = useState(null);
  const spent = picks.reduce((s, p) => s + p.cost, 0);
  const remaining = savedBudget !== null ? savedBudget - spent : null;
  const pct = savedBudget ? Math.min(100, (spent / savedBudget) * 100) : 0;

  const handleSet = () => {
    const val = parseInt(budget);
    if (!isNaN(val) && val > 0) { setSavedBudget(val); }
  };

  return (
    <div className="tab-content">
      <h2 className="section-title">Weekly Budget Tracker</h2>

      <div className="budget-input-row">
        <span className="budget-label">My weekly food budget</span>
        <div className="budget-field-row">
          <span className="budget-currency">Ksh</span>
          <input
            className="budget-input"
            type="number"
            placeholder="e.g. 1500"
            value={budget}
            onChange={e => setBudget(e.target.value)}
          />
          <button className="budget-set-btn" onClick={handleSet}>Set Budget</button>
        </div>
      </div>

      {savedBudget && (
        <div className="budget-card">
          <div className="budget-row">
            <span>Budget</span>
            <span className="accent">Ksh {savedBudget}</span>
          </div>
          <div className="budget-row">
            <span>Spent (saved picks)</span>
            <span style={{ color: pct > 80 ? '#e05c5c' : '#3ecf8e' }}>Ksh {spent}</span>
          </div>
          <div className="budget-row">
            <span>Remaining</span>
            <span className={remaining < 0 ? 'red' : 'green'}>
              {remaining < 0 ? '⚠️ Over by Ksh ' + Math.abs(remaining) : 'Ksh ' + remaining}
            </span>
          </div>
          <div className="progress-bar-wrap">
            <div
              className="progress-bar-fill"
              style={{
                width: `${pct}%`,
                background: pct > 80 ? 'var(--red)' : 'var(--green)'
              }}
            />
          </div>
          <span className="pct-label">{Math.round(pct)}% used</span>
        </div>
      )}

      <div className="tips-box" style={{ marginTop: '24px' }}>
        <h3 className="tips-title">📊 Budget Hacks for Comrades</h3>
        <ul className="tips-list">
          <li>Ksh 1,200/week is doable — that's Ksh 171/day (2 meals + snack).</li>
          <li>Make lunch your biggest meal — cheaper & more available in canteen.</li>
          <li>Skip supper 2x a week → save ~Ksh 200–300 easily.</li>
          <li>M-Pesa float check every Sunday before planning your week's meals.</li>
          <li>Share bulk groceries with roommates — cut cost by 40%.</li>
        </ul>
      </div>
    </div>
  );
}

// ---- ROOT APP ----
export default function App() {
  const [tab, setTab] = useState('Spinner');
  const [picks, setPicks] = useState(() => {
    try { return JSON.parse(localStorage.getItem('dishi_picks') || '[]'); } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('dishi_picks', JSON.stringify(picks));
  }, [picks]);

  const savePick = (meal) => {
    setPicks(prev => [{ ...meal, savedAt: Date.now() }, ...prev]);
  };

  const clearPicks = () => setPicks([]);

  const removePick = (index) => {
    setPicks(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="logo-wrap">
            <span className="logo-icon">🍽️</span>
            <div>
              <h1 className="logo-text">Dishi</h1>
              <span className="logo-sub">Comrade Edition 🇰🇪</span>
            </div>
          </div>
          <span className="picks-count">{picks.length} picks</span>
        </div>
      </header>

      {/* Tabs */}
      <nav className="tab-nav">
        {TABS.map(t => (
          <button
            key={t}
            className={`tab-btn ${tab === t ? 'tab-active' : ''}`}
            onClick={() => setTab(t)}
          >{t}</button>
        ))}
      </nav>

      {/* Content */}
      <main className="main">
        {tab === 'Spinner' && <SpinnerTab picks={picks} onSave={savePick} />}
        {tab === 'My Picks' && <MyPicksTab picks={picks} onClear={clearPicks} onRemove={removePick} />}
        {tab === 'Full Menu' && <FullMenuTab />}
        {tab === 'Budget' && <BudgetTab picks={picks} />}
      </main>

      {/* Footer */}
      <footer className="footer">
        Built with hunger &amp; code 🍽️ — for campus comrades
      </footer>
    </div>
  );
}
