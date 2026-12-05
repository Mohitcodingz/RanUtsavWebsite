import React from 'react'
import TopHeader from './components/TopHeader'
import { Routes, Route, BrowserRouter, Navigate } from 'react-router-dom'
import Homepage from './pages/Homepage/Homepage'
import Accommodation from './pages/Accommodation/Accommodation'
import Packages from './pages/Packages/Packages'
import SpecialDates from './pages/SpecialDates/SpecialDates'
import ContactUs from './pages/ContactUs/ContactUs'
import Navbar from './components/navbar/Navbar'
import ErrorPage from './utils/ErrorPage'
export default function App() {
  return (
    <div>
      <BrowserRouter>
        <TopHeader />
        <Navbar />
        <Routes>
          {/* <Route path='*' element={<Navigate to='/404' replace />} /> */}
          <Route path='/' element={<Homepage />} />
          <Route path='/accommodation' element={<Accommodation />} />
          <Route path='/packages' element={<Packages />} />
          <Route path='/specialDates' element={<SpecialDates />} />
          <Route path='/contactUs' element={<ContactUs />} />
          <Route path='*' element={<ErrorPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
