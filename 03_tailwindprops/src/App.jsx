import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0);
  let myObj = {
    username : "Janhvi",
    age : 21
  }
  return (
    <>
  
     <h1 class="text-3xl font-bold text-blue-600 underline">
  Tailwind CSS is working!</h1>
    <Card username = "Janhvi" time = "Thursday"/>
    <Card username = "Jay"/>
    
    </>
  )
}

export default App
