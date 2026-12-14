import React from 'react'
import PackageCard from './PackageCard'

export default function PackageCardLists() {
    return (
        <div className='w-full h-auto pb-10'>
            <h1 className='font-bold text-[var(--fest-bandhani)] flex item-center justify-center w-full min-h-[20px] text-[26px] p-8'>
                Rann Utsav Packages 2026-27
            </h1>
            <div>
                <PackageCard />
            </div>
        </div>
    )
}
