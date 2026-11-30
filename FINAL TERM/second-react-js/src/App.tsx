import { useState } from 'react';
import { useDashboard } from './hooks/useDashboard';
import CounterChart from './components/CounterChart';
import CounterSettings from './components/CounterSettings';
import './App.css';

function App() {

  const {
    state,
    dispatch,
    activeCounter: counter
  } = useDashboard();

  const [newName, setNewName] = useState('');

  const count = counter.values[counter.cursor];

  const history = counter.values.slice(
    0,
    counter.cursor + 1
  );

  const highest = Math.max(...history);
  const lowest = Math.min(...history);

  const step = Number(counter.step);

  const validStep =
    Number.isSafeInteger(step) &&
    step > 0;

  function addCounter() {

    const name = newName.trim();

    if (!name) return;

    dispatch({
      type: 'add',
      id: crypto.randomUUID(),
      name,
    });

    setNewName('');
  }

  function downloadHistory() {

    const data = {
      exportedAt: new Date().toISOString(),
      dashboard: state,
    };

    const file = new Blob(
      [JSON.stringify(data, null, 2)],
      { type: 'application/json' }
    );

    const url = URL.createObjectURL(file);

    const link = document.createElement('a');

    link.href = url;
    link.download = 'smart-counter-history.json';

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (

    <div className={
      state.darkMode
        ? 'dashboard dark'
        : 'dashboard light'
    }>

      {/* Navigation Bar */}

      <nav className="navbar">

        <div>

          <h2>Smart Counter</h2>

          <span className="muted">
            React JS | APWT Task 02 | V3.0
          </span>

        </div>

        <div className="nav-actions">

          <button
            className="secondary"
            onClick={downloadHistory}
          >
            ↓ Export JSON
          </button>

          <button
            className="secondary"
            aria-label="Toggle color theme"
            onClick={() =>
              dispatch({ type: 'toggleTheme' })
            }
          >
            {state.darkMode ? '☀️' : '🌙'}
          </button>

        </div>

      </nav>

      <div className="layout">

        {/* Sidebar */}

        <aside className="panel sidebar">

          <h3>My Counters</h3>

          {state.counters.map(item => (

            <div
              key={item.id}
              className="counter-item"
            >

              <button
                className={
                  item.id === state.activeId
                    ? 'counter-link selected'
                    : 'counter-link'
                }
                onClick={() =>
                  dispatch({
                    type: 'select',
                    id: item.id
                  })
                }
              >

                {item.name}

                <strong>
                  {item.values[item.cursor]}
                </strong>

              </button>

              <button
                className="delete-button"
                aria-label={`Delete ${item.name}`}
                disabled={state.counters.length === 1}
                onClick={() => {

                  if (window.confirm(
                    `Delete ${item.name}?`
                  )) {
                    dispatch({
                      type: 'remove',
                      id: item.id
                    });
                  }

                }}
              >
                ×
              </button>

            </div>

          ))}

          <form onSubmit={event => {

            event.preventDefault();
            addCounter();

          }}>

            <input
              type="text"
              placeholder="Counter name"
              value={newName}
              maxLength={30}
              onChange={e =>
                setNewName(e.target.value)
              }
              required
            />

            <button
              className="primary full-width"
              type="submit"
            >
              + Add Counter
            </button>

          </form>

          <div className="shortcuts">

            <h3>Keyboard Shortcuts</h3>

            <p><kbd>+</kbd> Increase</p>
            <p><kbd>-</kbd> Decrease</p>
            <p><kbd>R</kbd> Reset</p>
            <p><kbd>Ctrl + Z</kbd> Undo</p>
            <p><kbd>Ctrl + Y</kbd> Redo</p>

          </div>

        </aside>

        {/* Main Dashboard */}

        <main className="main-content">

          <h1>{counter.name}</h1>

          <p className="muted">
            Manage and monitor your counter activity.
          </p>

          {/* Statistics */}

          <div className="stats-grid">

            <div className="panel stat-card">
              <span>Value Changes</span>
              <h2>{counter.changes}</h2>
            </div>

            <div className="panel stat-card">
              <span>Highest Value</span>
              <h2 className="green">{highest}</h2>
            </div>

            <div className="panel stat-card">
              <span>Lowest Value</span>
              <h2 className="red">{lowest}</h2>
            </div>

            <div className="panel stat-card">
              <span>Number Type</span>
              <h2>
                {count % 2 === 0 ? 'Even' : 'Odd'}
              </h2>
            </div>

          </div>

          {/* Counter Application */}

          <section className="panel counter-panel">

            <h3>Live Counter</h3>

            <div className={
              count === 0
                ? 'count zero'
                : count % 2 === 0
                  ? 'count green'
                  : 'count orange'
            }>
              {count}
            </div>

            <p className="muted">
              Range: {counter.min} – {counter.max}
            </p>

            <div className="step-control">

              <label>Custom Step Value</label>

              <input
                type="number"
                min="1"
                max="1000000"
                step="1"
                value={counter.step}
                onChange={e =>
                  dispatch({
                    type: 'step',
                    value: e.target.value
                  })
                }
              />

              {!validStep && (
                <p className="red">
                  Enter a positive whole number.
                </p>
              )}

              <div className="button-row">

                {[1, 5, 10, 100].map(value => (

                  <button
                    key={value}
                    className={
                      step === value
                        ? 'primary'
                        : 'secondary'
                    }
                    onClick={() =>
                      dispatch({
                        type: 'step',
                        value: String(value)
                      })
                    }
                  >
                    {value}
                  </button>

                ))}

              </div>

            </div>

            <div className="button-row">

              <button
                className="danger"
                disabled={
                  !validStep || count <= counter.min
                }
                onClick={() =>
                  dispatch({ type: 'decrease' })
                }
              >
                − Decrease
              </button>

              <button
                className="secondary"
                onClick={() =>
                  dispatch({ type: 'reset' })
                }
              >
                Reset
              </button>

              <button
                className="success"
                disabled={
                  !validStep || count >= counter.max
                }
                onClick={() =>
                  dispatch({ type: 'increase' })
                }
              >
                + Increase
              </button>

            </div>

            <div className="button-row">

              <button
                className="secondary"
                disabled={counter.cursor === 0}
                onClick={() =>
                  dispatch({ type: 'undo' })
                }
              >
                ↶ Undo
              </button>

              <button
                className="secondary"
                disabled={
                  counter.cursor ===
                  counter.values.length - 1
                }
                onClick={() =>
                  dispatch({ type: 'redo' })
                }
              >
                ↷ Redo
              </button>

            </div>

          </section>

          {/* Analytics */}

          <CounterChart values={history} />

          {/* Counter Settings */}

          <CounterSettings
            key={counter.id}
            counter={counter}
            onSave={(min, max) =>
              dispatch({
                type: 'limits',
                min,
                max
              })
            }
          />

          {/* Activity History */}

          <section className="panel">

            <div className="section-header">

              <h3>Activity History</h3>

              <button
                className="danger"
                onClick={() => {

                  if (window.confirm(
                    'Clear counter history?'
                  )) {
                    dispatch({ type: 'clear' });
                  }

                }}
              >
                Clear History
              </button>

            </div>

            <div className="history-list">

              {history
                .map((value, index) => ({
                  value,
                  index
                }))
                .reverse()
                .slice(0, 10)
                .map(item => (

                  <div
                    className="history-item"
                    key={item.index}
                  >

                    <div>

                      <strong>
                        {item.index === 0
                          ? 'Starting Value'
                          : `Operation ${item.index}`}
                      </strong>

                    </div>

                    <span className="history-value">
                      {item.value}
                    </span>

                  </div>

                ))}

            </div>

          </section>

        </main>

      </div>

      {/* Footer */}

      <footer>

        <p>
          Developed by Mishal | CSE Student | AIUB
        </p>

        <p>
          Smart Counter Dashboard V3.0
        </p>

        <a
          href="https://github.com/mishalweb"
          target="_blank"
          rel="noreferrer"
        >
          GitHub Profile
        </a>

      </footer>

    </div>
  );
}

export default App;