import { Route, Routes } from "react-router-dom"
import Header from "../components/header/Header"
import Home from "../pages/Home"
import { Products } from "../pages/Products"
import UserList from "../components/carousel/useContext/UserList"



export const AppRouter=()=>{
    return(
        <>
            <Routes>
                <Route  path="/" element={<Home />} />  
                <Route  path="/products" element={<Products />} />             
                  <Route path='userList' element={<UserList/>}/>
                  {/* <Route path="/parent" element={<Child/>}/> */}

            </Routes>
        </>
    )
}