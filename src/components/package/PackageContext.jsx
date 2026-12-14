import React from 'react'
export default function PackageContext() {
    return (
        <div>
            <div className="relative w-full h-[300px] sm:h-[380px] md:h-[450px]">
                <img
                    src="src/assets/img/RanutsavPackage.png"
                    alt="Accommodation Banner"
                    className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/35 flex items-center justify-center px-4">
                    <h1 className="w-1/2 text-3xl sm:text-5xl md:text-6xl font-bold text-white uppercase tracking-wide text-center drop-shadow-[0_6px_18px_rgba(0,0,0,0.85)]">
                        Kutch Rann Utsav Tour Package
                    </h1>
                </div>
            </div>
        </div>
    )
}