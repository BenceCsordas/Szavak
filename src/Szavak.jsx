import React from 'react'
import { useState } from 'react'
import Papír from './Papír'

const Szavak = ({addSzo, valasztottSzavak, setValasztottSzavak}) => {
    
   
    const szavak = ["papa", "nandor", "deadracoon", "sterko", "pre", "fogatlan", "láb"]
    const delSzo = () => {
        setValasztottSzavak([])
    }
    
    return (
    <div className='mainDiv'>
    <div className='szavakDiv' data-testId="szavak">
      {szavak.map(obj=>
        <p key={obj} onClick={()=>addSzo(obj)}>{obj}</p>
      )}
    </div>
   
        <Papír valasztottSzavak={valasztottSzavak} delSzo={delSzo}/>
    </div>
  )
}

export default Szavak
