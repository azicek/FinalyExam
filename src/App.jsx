import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/header/Header'
import AboutUsPage from './pages/AboutUsPage'
import CareersPage from './pages/CareersPage'
import Footer from './components/footer/Footer'
import ServicePage from './pages/ServicePage'
import ContactUsPage from './pages/ContactUsPage'
import LoginPage from './pages/LoginPage'
import BlogPage from './pages/BlogPage'
import NotPage from './pages/NotPage'
export default function App() {
  return (
    <div>
      <Header />
        <Routes>
    <Route path='/' element={<AboutUsPage />} />
   <Route path='/careers' element={<CareersPage />} />
   <Route path='/services' element={<ServicePage />} />
   <Route path='/blog' element={<BlogPage />} />
   <Route path='/contact' element={<ContactUsPage />} />
   <Route path='/login' element={<LoginPage />} />
    <Route path='*' element={<NotPage />} />
        </Routes>
     <Footer />
    </div>
  )
}
