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

const App = () => {
  return (
    <div>
      <Header/>
      <BCarousel/>
      <Box/>
      <Footer/>
      <Parent/>
      <VirtualDom/>
    </div>
  )
}

export default App
