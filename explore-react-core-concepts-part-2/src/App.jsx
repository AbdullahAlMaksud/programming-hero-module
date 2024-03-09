import './App.css'

function App() {

  function handleClick() {
    alert('Button Clicked')
  }

  const handleClick2 = () => {
    alert('button 2 Clicked')
  }

  const addToFive = (num) => {
    alert(num + 5);
  }

  return (
    <>
      <h1>React Core Concepts 2</h1>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick2}>Click 2</button>
      <button onClick={() => { alert('Clicked Item') }}>Thirds</button>
      {/* Problematic Things */}
      <button onClick={() => addToFive(5)}>Click To Add</button>
    </>
  )
}

export default App
