import { useRef } from 'react'
import './App.css'

function App() {

  const display_ref = useRef('')

  async function handleClick(){
    try{
      const response = await fetch("https://jsonplaceholder.typicode.com/users")
      const data = await response.json()
      display_ref.current.innerHTML = data
    }
    catch(e){
      console.error("Error: ", e)
    }
  }

  return (
    <>
      <div style={{width: '100vw', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: '2rem'}}>
        <div ref={display_ref} style={{border: 'solid 2px black', padding: '1rem', borderRadius: '4px', width: '50vw'}}></div>
        <button style={{borderRadius:'8px', background: 'blue', color: 'white', padding: '1rem'}} onClick={handleClick}>Load Users</button>
      </div>
    </>
  )
}

export default App
