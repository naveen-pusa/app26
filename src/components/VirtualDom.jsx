import React, { useState } from 'react'

const VirtualDom = () => {
    let[naveen, setraju]=useState(0)
  return (
<>
<center>
    <h1>count:{naveen}</h1>
    <button onClick={()=>setraju(naveen+1)}>INC</button>
    <button onClick={()=>setraju(naveen-1)}>DEC</button>
</center>
</>
  )
}

export default VirtualDom

