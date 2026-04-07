import React from 'react'
import Header from './components/header/Header.jsx'
import Box from './components/cards/Box.jsx'
import Footer from './components/footer/Footer.jsx'
// import MyCarousel from './components/Carousel/Carousel.jsx'
import BCarousel from './components/carousel/BCarousel.jsx'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js'
import Parent from './components/Parent.jsx'
import VirtualDom from './components/VirtualDom.jsx'
import Layout from './components/card_components/layout.jsx'
import Card_layout from './components/card_components/Card_layout.jsx'
import { AppRouter } from './router/AppRouter.jsx'
import MainLayout from './layout/mainLayout.jsx'


const App = () => {
  return (
  <div>
  {/* <Card_layout/> */}
<MainLayout />
  
      {/* <Header/> */}
      {/* <BCarousel/> */}
      {/* <Box/> */}
      {/* <Parent/> */}
      {/* <Footer/> */}
      {/* <VirtualDom/> */}
  </div>
  )
}
export default App
