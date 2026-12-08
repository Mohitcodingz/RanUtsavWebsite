import React from 'react'

export default function TentCityInfo() {
    return (
        <section className="w-full py-14 px-6 bg-[var(--bg-salt)]">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

                {/* Left Side: Image */}
                <div className="lg:col-span-5">
                    <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-[var(--nav-cream-bottom)]">
                        <img
                            src="src/assets/img/amitab-image.jpg"
                            alt="Amitabh Bachchan - Rann Utsav The Tent City Kutch"
                            className="w-full h-[380px] sm:h-[440px] object-cover object-top hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                </div>

                {/* Right Side: Content */}
                <div className="lg:col-span-7">
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[var(--cta-marigold-dark)]">
                        Kutch • Gujarat Tourism
                    </span>

                    <h2 className="mt-1 text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--fest-bandhani)] leading-tight">
                        Rann Utsav The Tent City - Kutch
                    </h2>

                    {/* Marigold Accent Bar */}
                    <div className="w-20 h-1 bg-[var(--cta-marigold-dark)] rounded-full my-5" />

                    {/* Paragraphs */}
                    <div className="space-y-4 text-[var(--text-night)]/85 text-sm sm:text-base leading-relaxed">
                        <p>
                            Rann Utsav Tent City, located near Dholavira in Gujarat, is set within one of the most ecologically and culturally rich landscapes in the world. This remarkable region offers an extraordinary blend of pristine natural beauty, deep-rooted cultural heritage, and vibrant traditional celebrations. Held annually, the Rann Utsav Festival beautifully captures this spirit, presenting a colourful showcase of music, dance, art, and festive experiences that highlight the grandeur of this unique destination. Under the moonlit sky, the White Desert transforms into a surreal wonderland, creating an unforgettable spectacle of nature’s magic.
                        </p>

                        <p>
                            The White Rann is renowned for its lively cultural expressions, including folk dances, traditional music, and exquisite handicrafts. Visitors can discover fine textiles, intricate embroidery, bandhani sarees, traditional jewellery, and detailed mirror work that reflect Gujarat’s rich artistic legacy. Guests are warmly welcomed by local communities, whose traditions and way of life remain closely connected to the region’s natural surroundings.
                        </p>

                        {/* Highlighted Quote Callout */}
                        <blockquote className="border-l-4 border-[var(--cta-marigold-dark)] bg-[var(--nav-cream-top)] px-5 py-3.5 rounded-r-xl italic text-[var(--text-night)] font-medium">
                            “Kutch Nahin Dekha Toh Kuch Nahi Dekha”
                            <span className="block not-italic text-xs sm:text-sm text-[var(--text-night)]/70 mt-1">
                                — Amitabh Bachchan, Brand Ambassador of Gujarat Tourism (“If you haven’t seen it, you haven’t truly seen anything.”)
                            </span>
                        </blockquote>

                        <p>
                            This powerful message perfectly conveys the unmatched charm of the Rann Utsav Festival and the timeless beauty of this extraordinary destination.
                        </p>
                    </div>

                    {/* CTA Button */}
                    {/* <button className="mt-7 px-8 py-3 rounded-md bg-[var(--fest-bandhani)] text-white font-semibold tracking-wider text-sm uppercase shadow-md hover:brightness-110 transition-all cursor-pointer">
                        View More
                    </button> */}
                </div>

            </div>
        </section>
    )
}