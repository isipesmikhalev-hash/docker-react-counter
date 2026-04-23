import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <div className="counter-container">
        <h1>🐳 Docker + React Counter 🐳</h1>
        <div className="counter-display">
          <span className="counter-number">{count}</span>
        </div>
        <div className="buttons">
          <button className="btn btn-minus" onClick={() => setCount(count - 1)}>
            -1
          </button>
          <button className="btn btn-reset" onClick={() => setCount(0)}>
            Reset
          </button>
          <button className="btn btn-plus" onClick={() => setCount(count + 1)}>
            +1
          </button>
        </div>
        <p className="docker-message">Hello, Docker! 🎉</p>
      </div>
    </div>
  );
}

export default App;