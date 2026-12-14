import React from 'react'
import Footer from '../../components/footer/Footer'
import PackageContext from '../../components/package/PackageContext'
import PackageTable from '../../components/package/PackageTable'

export default function Packages() {
  return (
    <div>
      {/* <h1>Packages</h1> */}
      <PackageContext />
      <PackageTable />
      <Footer />
    </div>
  )
}