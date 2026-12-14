import React from 'react'

export default function ContactUsContext() {
  return (
    <div>
      <div className="relative w-full h-[300px] sm:h-[380px] md:h-[450px]">
                <img
                    src="src/assets/img/contactus.jpg"
                    alt="ContactUsBanner"
                    className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/35 flex items-center justify-center px-4">
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white uppercase tracking-wide text-center drop-shadow-[0_6px_18px_rgba(0,0,0,0.85)]">
                        Contact Us
                    </h1>
                </div>
            </div>
    </div>
  )
}
