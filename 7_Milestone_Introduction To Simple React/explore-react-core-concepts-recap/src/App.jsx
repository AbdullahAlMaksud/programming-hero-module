import { useState } from 'react'
import Posts from './Posts'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h3>React Core Concepts Recap</h3>
      <ol>
        <li>Component</li>
        <li>JSX</li>
        <li>Props</li>
        <li>Event Handler</li>
        <li>State</li>
        <li>Side Effect: Load Data</li>
      </ol>
      <hr />
      <Posts></Posts>
    </>
  )
}

export default App
