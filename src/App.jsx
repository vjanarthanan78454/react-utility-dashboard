import { useState } from 'react'
import './App.css'

function App() {
  // Counter state
  const [count, setCount] = useState(0)

  // Random number state
  const [randomNumber, setRandomNumber] = useState(null)

  // Generate random number
  const generateNumber = () => {
    const number = Math.floor(Math.random() * 100) + 1
    setRandomNumber(number)
  }

  return (
    <div className="dashboard">

      <h1>React Utility Dashboard</h1>
      <p>Welcome to your utility dashboard</p>

      {/* Counter Section */}
      <div className="card">
        <h2>Counter</h2>

        <h1>{count}</h1>

        <button onClick={() => setCount(count + 1)}>
          Increment
        </button>

        <button onClick={() => setCount(count > 0 ? count - 1 : 0)}>
          Decrement
        </button>

        <button onClick={() => setCount(0)}>
          Reset
        </button>

        {count === 0 && (
          <p>Minimum limit reached</p>
        )}
      </div>

      {/* Random Number Section */}
      <div className="card">
        <h2>Random Number Generator</h2>

        <h1>
          {randomNumber === null
            ? 'No number generated yet'
            : randomNumber}
        </h1>

        <button onClick={generateNumber}>
          Generate Random Number
        </button>
      </div>

    </div>
  )
}

export default App