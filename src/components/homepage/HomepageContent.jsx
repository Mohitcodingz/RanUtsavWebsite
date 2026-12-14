import React from 'react'
import PackageCardLists from '../accpackage/PackageCardLists'
import RanUtsavInfo from './RanUtsavInfo'
import FeaturePreview from './FeaturePreview'
import TentCityInfo from './TentCityInfo'
import Faq from '../faq/Faq'
import MapsData from '../../context/MapsData'
import Footer from '../footer/Footer'


export default function HomepageContent() {
  return (
    <div>
      <div className="relative w-full h-[460px] md:h-[550px] overflow-hidden">
        <img
          src="src/assets/img/ranUtsaavBanner.webp"
          alt="Rann Utsav Banner"
          className="w-full h-full object-center object-cover brightness-90"
        />

        <div className="absolute inset-0 bg-black/25 flex flex-col items-center justify-center text-center px-4">
          {/* Top Tagline */}
          <span className="text-sm sm:text-base md:text-lg font-semibold uppercase tracking-[0.25em] text-[#FDE6C4] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            Experience The Season of
          </span>

          {/* Main Hero Title */}
          <h1 className="mt-2 text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-wider text-[#FF9808] leading-none drop-shadow-[0_6px_18px_rgba(0,0,0,0.85)]">
            Rann Utsav
          </h1>
          <br />
          {/* Accent Divider
          <div className="w-24 h-1 bg-[#FFFDF9]/90 rounded-full my-5 shadow-md" /> */}

          {/* Season Dates */}
          <p className="text-base sm:text-xl md:text-2xl font-bold tracking-[0.15em] uppercase text-[#FFFDF9] drop-shadow-[0_3px_10px_rgba(0,0,0,0.9)]">
            Season Dates: 2026 – 2027
          </p>
        </div>
      </div>
      <PackageCardLists />
      <RanUtsavInfo />
      <FeaturePreview />
      <TentCityInfo />
      <Faq />
      <MapsData />
      <Footer />
    </div>
  )
}