import React from 'react'

const Child = ({name,id,age,role}) => {
  return (
    <>
    <center>
       <div className="card m-3 " style={{width: '18rem'}}>
  {/* <img src="..." className="card-img-top" alt="..."/> */}
  <div className="card-body text-center">
    <h5 className="card-title " >{name}</h5>
    <p className="card-text text-danger">{id}</p>
    {/* <a href="#" className="btn btn-primary" src={age}>{}</a> */}
    <p className="card-text">{age}</p>
    <p className="card-text">{role}</p>
   
  </div>
</div>
    </center>
    </>
  )
}

export default Child  
