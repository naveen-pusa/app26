import React from 'react'
import Child from './Child'

const Parent = () => {
  return (
   <>
   <div>
      <Child name="Naveen"/>
      <Child name="Rahul" />
      <Child name="Priya" />
    </div>
   </>
  )
}

export default Parent
