import { Route, Routes } from "react-router-dom"
import Header from "../components/header/Header"
import Home from "../pages/Home"
import { Products } from "../pages/Products"


export const AppRouter=()=>{
    return(
        <>
            <Routes>
                <Route  path="/" element={<Home />} />  
                <Route  path="/products" element={<Products />} />             
                  
            </Routes>
        </>
    )
}