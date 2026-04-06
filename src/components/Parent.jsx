import React from 'react'
import Child from './Child'
import { users } from './Data'

const Parent = () => {
  return (
   <>
   <div>
     {users.map(data=>
      <Child
      name={data.name}
      id={data.id}
      age = {data.age}
      role = {data.role}/>
     )}
    </div>
   </>
  )
}

export default Parent
