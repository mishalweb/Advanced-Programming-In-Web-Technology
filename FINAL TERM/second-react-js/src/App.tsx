import { useState } from 'react';
import './App.css';

function App() {

  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [darkMode, setDarkMode] = useState(true);
  const [history, setHistory] = useState<number[]>([]);

  function updateCounter(value: number) {
    setCount(value);
    setHistory(previous => [value, ...previous].slice(0, 5));
  }

  function increase() {
    updateCounter(count + step);
  }

  function decrease() {
    updateCounter(Math.max(0, count - step));
  }

  function reset() {
    updateCounter(0);
  }

  return (
    <div className={darkMode ? "container dark" : "container light"}>

      <div className="card">

        <div className="header">
          <span>REACT JS | TASK 02</span>

          <button
            className="theme-button"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        <h1>Counter Application</h1>

        <h2 className={
          count === 0 ? "zero" :
          count % 2 === 0 ? "even" : "odd"
        }>
          {count}
        </h2>

        <p className="number-type">
          {count % 2 === 0 ? "Even Number" : "Odd Number"}
        </p>

        <p>Increment / Decrement Value</p>

        <div className="step-buttons">

          <button
            className={step === 1 ? "active" : ""}
            onClick={() => setStep(1)}
          >
            1
          </button>

          <button
            className={step === 5 ? "active" : ""}
            onClick={() => setStep(5)}
          >
            5
          </button>

          <button
            className={step === 10 ? "active" : ""}
            onClick={() => setStep(10)}
          >
            10
          </button>

        </div>

        <div className="buttons">

          <button
            className="decrease"
            onClick={decrease}
          >
            - {step}
          </button>

          <button
            className="reset"
            onClick={reset}
          >
            Reset
          </button>

          <button
            className="increase"
            onClick={increase}
          >
            + {step}
          </button>

        </div>

        <div className="history">

          <h3>Counter History</h3>

          {history.length === 0 ? (
            <p>No activity yet</p>
          ) : (
            <div className="history-list">

              {history.map((value, index) => (
                <span key={index}>
                  {value}
                </span>
              ))}

            </div>
          )}

        </div>

        <p className="footer">
          Developed by Mishal | CSE Student
        </p>

        <a
          className="github"
          href="https://github.com/mishalweb"
          target="_blank"
          rel="noreferrer"
        >
          My GitHub
        </a>

      </div>

    </div>
  );
}

export default App;