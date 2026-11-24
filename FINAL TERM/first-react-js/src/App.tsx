import './App.css';
import profilePhoto from './assets/mishal.png';

function App() {
  return (
    <div className="container">
      <div className="card">

        <img
          src={profilePhoto}
          alt="Mishal"
          className="avatar"
        />

        <h1>Mishal</h1>

        <p>CSE Student</p>

        <div className="hello-box">
          Hello from Mishal 👋
        </div>

        <a
          href="https://github.com/mishalweb"
          target="_blank"
          rel="noreferrer"
        >
          My GitHub
        </a>

        <p className="university">
          American International University-Bangladesh
        </p>

      </div>
    </div>
  );
}

export default App;