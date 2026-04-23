import axios from 'axios'
import React, { useContext, useState } from 'react'


export let context= useContext()

const UserList = () => {

  let [user,setuser] = useState()
 async function api() {
   let {data} = await axios.get('https://dummyjson.com/users')
  //  setuser(data.user || [])
   console.log(data);
   console.log('sdfghj');
   
 }
 api()


  return (
    <>
  


    
    </>
  )
}

export default UserList
