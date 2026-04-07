import React from 'react'
import Layout from './layout'
import { users } from '../Data'



const Card_layout = () => {
    console.log(users)
  return (
    <div className='cards mt-5'>
      {/* <Layout name={'Naveen'} desc={"asdfghjksdfghjksdfghjk"}/>
      <Layout name={'Bujji'} desc={"dfcgvhbjnkdzdxfgvhbjk"}/> */}
      {users.map(nana=>{
        return(
            <div key={nana.id}>
                {nana.age}
            </div>
        )
      }
        // <div>
        //     {nana.age}
        // </div>
    
      )}


    </div>
  )
}

export default Card_layout
