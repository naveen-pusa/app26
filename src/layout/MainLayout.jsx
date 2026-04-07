import React from 'react'
import Header from '../components/header/Header'
import Footer from '../components/footer/Footer'
import { AppRouter } from '../router/AppRouter'

export default function MainLayout() {
  return (
    <div>
        <Header />

        <AppRouter />
        <Footer />
      
    </div>
  )
}
