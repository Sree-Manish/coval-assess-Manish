import { useRef, useState } from 'react'
import './App.css'

function App() {

  const display_ref = useRef('')
  const [loaded, setLoaded] = useState(false)
  const [data, setData] = useState([])

  async function handleClick(){
    try{
      const response = await fetch("https://jsonplaceholder.typicode.com/users")
      const data = await response.json()
      setData(data)
      setLoaded(true)
    }
    catch(e){
      console.error("Error: ", e)
    }
  }

  return (
    <>
      <div style={{width: '100vw', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: '2rem'}}>
        {loaded && 
        <ul>
          {data.map((item, index)=>{
            return <li key={index}>{item.id} : {item.name}  ( {item.username} )</li>
          })}
        </ul>}
        <button style={{borderRadius:'8px', background: 'blue', color: 'white', padding: '1rem'}} onClick={handleClick}>Load Users</button>
      </div>
    </>
  )
}

export default App
