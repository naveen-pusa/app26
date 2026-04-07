import React from 'react'

export const Layout = ({name=name,desc=desc}) => {
  return (
    <>
    <div className='continer'>
        <h1>{name}</h1>
        <img  src="https://t3.ftcdn.net/jpg/04/33/72/40/360_F_433724006_Kv2UN9hyTvQRiU30z9tAXWJ3RoUz2WqC.jpg" alt="online" />
        <p>{desc}</p>
    </div>
    </>
  )
}

export default Layout
