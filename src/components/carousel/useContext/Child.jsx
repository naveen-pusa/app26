import React, { useContext } from 'react'
export let data= useContext()
const Child = () => {
  return (
    <div>
      <h1>{data}</h1>
    </div>
  )
}

export default Child
