import React from 'react'

const Papír = ({valasztottSzavak, delSzo}) => {
    
  return (
     <div className='szavakHolder'>
            {valasztottSzavak.map(obj=>
                <p className='szavak'>{obj}</p>
            )}
            <div className="darab">{valasztottSzavak.length} <img src="/kuka.png" alt="" onClick={delSzo}/></div>
    </div>
  )
}

export default Papír
