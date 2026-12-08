import React from 'react'

export default function Map() {
    return (
        <div className="w-full h-[500px] sm:h-[500px] md:h-[450px] rounded-2xl overflow-hidden">
            <iframe
                title="Rann of Kutch Map"
                src="https://maps.google.com/maps?q=Rann+of+Kutch,+Gujarat&t=&z=10&ie=UTF8&iwloc=&output=embed"
                // className="w-[] h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            />
        </div>
    )
}