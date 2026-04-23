import React from 'react'
import Header from '../components/header/Header'
import Footer from '../components/footer/Footer'
import { AppRouter } from '../router/AppRouter'
import Parent from '../components/Parent'

export default function MainLayout() {
  return (
    <div>
        <Header />
<Parent/>
        <AppRouter />
        <Footer />
      
    </div>
  )
}
