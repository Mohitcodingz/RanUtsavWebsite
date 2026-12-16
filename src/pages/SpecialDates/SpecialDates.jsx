import React from 'react'
import Footer from '../../components/footer/Footer'
import SpecialDatesContext from '../../components/SpecialDatesContext'
import SpecialDateMain from '../../components/specialDates/SpecialDateMain'

export default function SpecialDates() {
  return (
    <div>
      <SpecialDatesContext />
      <SpecialDateMain/>
      <Footer />
    </div>
  )
}