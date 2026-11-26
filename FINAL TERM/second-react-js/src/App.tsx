import { useState } from 'react';
import './App.css';

function App() {

  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <div className="card">

        <h1>Counter Application</h1>

        <p>React JS - Task 02</p>

        <h2>{count}</h2>

        <div className="buttons">

          <button
            className="decrease"
            onClick={() => setCount(count - 1)}
          >
            Decrease
          </button>

          <button
            className="reset"
            onClick={() => setCount(0)}
          >
            Reset
          </button>

          <button
            className="increase"
            onClick={() => setCount(count + 1)}
          >
            Increase
          </button>

        </div>

        <p className="footer">
          Developed by Mishal | CSE Student
        </p>

      </div>
    </div>
  );
}

export default App;