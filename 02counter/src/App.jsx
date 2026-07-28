import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  let [counter, setCounter] = useState(10);  // useState gives counter variable and setcounter method;
  let [history, setHistory] = useState([]); // This starts as an empty list: []



  // How to add a new number to an array state safely:


  const resetVal = 10;

  const addValue = () => {
    if (counter < 20) {
      console.log("clicked:", counter);
      const newnumber = counter + 1;
      setCounter(counter + 1);
      setHistory([...history, newnumber]);
    }

  }

  const decreaseValue = () => {
    if (counter > 0) {
      console.log("clicked:", counter);
      const newnumber = counter - 1;
      setCounter(counter - 1);
      setHistory([...history, newnumber]);
    }

  }

  const resetValue = () => {
    setCounter(resetVal);
  }

  return (
    <>
      <body style={{ backgroundColor: counter === 20 ? 'green' : counter === 0 ? 'red' : 'black' }}>
        <div>
          <h1>Chai aur React</h1>
          <h2>
            Counter Value: {counter}
          </h2>
          <button
            onClick={addValue}
          >Add Value</button>
          <br />
          <button
            onClick={decreaseValue}
          >Decrease Value</button>
          <br />
          <button
            onClick={resetValue}
          >Reset button</button>
        </div>

        <h3>History:</h3>
        <ul>
          {history.map((num, index) => (
            <li key={index}>{num}</li>
          ))}
        </ul>

      </body>


    </>
  )
}

export default App
