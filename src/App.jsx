import { useState } from 'react'
import './App.css'
import Szavak from './Szavak'

function App() {
   const [valasztottSzavak, setValasztottSzavak] = useState([])
  const addSzo = (szo) => {
        if(valasztottSzavak.length==0||valasztottSzavak[valasztottSzavak.length-1] != szo) setValasztottSzavak(prev=> [...prev, szo])
    }
  return (
    <div className='app'>

      <Szavak addSzo={addSzo} valasztottSzavak={valasztottSzavak} setValasztottSzavak={setValasztottSzavak}/>
    </div>
  )
}

export default App
