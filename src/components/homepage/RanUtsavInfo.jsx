import React from 'react'

export default function RanUtsavInfo() {
    return (
        <section className="w-full py-12 bg-[var(--nav-cream-top)]">
            <div className="max-w-6xl mx-auto text-center">
                {/* Heading */}
                <h1 className="text-3xl md:text-4xl font-extrabold text-[var(--fest-bandhani)] tracking-tight">
                    Official Rann Utsav 2026-27
                </h1>
                {/* Season Dates Badge */}
                <p className="mt-3 inline-block px-5 py-1.5 text-sm md:text-base font-semibold text-[var(--cta-marigold-dark)]">
                    Rann Utsav Season Dates – 1st Nov 2026 - 7th March 2027
                </p>
                {/* Subtle Divider */}
                <div className="w-20 h-1 bg-[var(--cta-marigold-dark)] mx-auto my-6 rounded-full" />
                {/* Body Copy */}
                <div className="space-y-4 text-[var(--text-night)]/85 text-sm md:text-base leading-relaxed text-left md:text-center">
                    <p>
                        Rann Utsav 2026–27 in Dhordo is a celebration where a vibrant tent city comes alive each year, hosting nearly 100 days of cultural festivities amidst the breathtaking White Desert. Initiated by Hon’ble Prime Minister Shri Narendra Modi, this iconic festival beautifully showcases Gujarat’s rich heritage, traditional art forms, and remarkable natural landscapes.
                    </p>
                    <p>
                        We exclusively promote <strong className="text-[var(--text-night)]">Rann Utsav - The Tent City</strong>, an official property endorsed and initiated by Gujarat Tourism, the state’s authorized government body for tourism promotion.
                    </p>
                    <p>
                        The White Rann Tent City is professionally managed by Gujarat Tourism to ensure the highest standards of quality, safety, and comfort. Guests can enjoy an authentic local experience at Dhordo Rann Utsav, an event officially organized and curated by Gujarat Tourism.
                    </p>
                    <p>
                        Rann Utsav, a flagship initiative of Gujarat Tourism, reflects the state’s vision to present its unique cultural legacy and natural wonders to visitors from across the globe, offering a truly unforgettable experience at Rann Utsav Gujarat.
                    </p>
                </div>
                {/* CTA Button */}
                <button className="mt-8 px-8 py-3 rounded-md bg-[var(--fest-bandhani)] text-white font-semibold tracking-wider text-sm uppercase shadow-md hover:brightness-110 transition-all cursor-pointer">
                    View More
                </button>
            </div>
        </section>
    )
}