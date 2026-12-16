import React from 'react'
import { Link } from 'react-router-dom'

export default function AccContext() {
    const preview = [
        {
            label: "Darbari Suite",
            para: "Make your stay at Rann Utsav - The Tent City an absolute royal affair by staying in the Darbari Suite. The Suite provides imperial indulgences, majestic interiors, elegant furnishings, and luxurious amenities, including AC, flat-screen TV, and non-alcoholic minibar, as well as a sit-out area for a campfire.",
            img: "src/assets/img/DarbariSuite.jpg",
            points: [
                "Spread across 1,600 sq. ft",
                "King-sized beds",
                "Royal sofa set",
                "Express Check-in",
                "Living Room",
                "Dressing room",
                "Luxury toiletries",
                "Privilege Transfers",
                "Two bedrooms",
                "Private dining area",
                "Tea/Coffee Maker",
            ],
        },
        {
            label: "Rajwadi Suite",
            para: "The Rajwadi Suite Stay is a magnificent experience, complete with a well-appointed living room furnished with a royal sofa set, a posh master bedroom, a spacious dressing room, an attached bathroom, a delightful private dining area, a sit-out area by the campfire, and amenities such as air conditioning, heating, a flat-screen TV, and a non-alcoholic minibar.",
            img: "src/assets/img/RajwadiSuite.jpg",
            points: [
                "Spread across 900 sq. ft.",
                "Dressing Room",
                "Luxury toiletries",
                "Express Check-in",
                "Living Room",
                "Royal sofa set",
                "Tea/Coffee Maker",
                "Privilege Transfers",
                "Bedroom",
            ],
        },
        {
            label: "Super Premium Tents",
            para: "Introducing the luxury of a premium tent with glamping desires fulfilled. The best thing about the Super Premium Class tents is that they easily connect you to all areas of Rann Utsav - The Tent City.",
            img: "src/assets/img/SuperPremiumTents.webp",
            points: [
                "The Tent City",
                "Spread across 473 sq. ft.",
                "Double Bed",
                "Air Conditioner",
                "Spacious Front Porch",
                "Cosy Sitting Area",
                "Tea/Coffee Maker",
                "Attached Bathroom",
                "Luxury Toiletries",
            ],
        },
    ]

    return (
        <div className="w-full bg-[var(--bg-salt)]">
            {/* Hero Banner */}
            <div className="relative w-full h-[300px] sm:h-[380px] md:h-[450px]">
                <img
                    src="src/assets/img/acc1.webp"
                    alt="Accommodation Banner"
                    className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/35 flex items-center justify-center px-4">
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white uppercase tracking-wide text-center drop-shadow-[0_6px_18px_rgba(0,0,0,0.85)]">
                        Accommodation
                    </h1>
                </div>
            </div>

            {/* Intro Paragraph */}
            <div className="max-w-4xl mx-auto px-6 py-12 md:py-16 text-center">
                <p className="text-sm sm:text-base md:text-lg leading-relaxed text-[var(--text-night)]/85">
                    Enjoy the colours of the morning sun while sipping a hot cup of tea by your tent. Discover the various shades of togetherness while strolling through the Tent City, which welcomes you with open arms. Indulge in regional cuisines while surrounded by majestic interiors, elegant furnishings, and luxurious amenities. Prepare yourself for a one-of-a-kind tent experience that matches scales with best-in-class hospitality, providing you with a plethora of options that will leave you speechless.
                </p>
            </div>

            {/* Accommodation Sections */}
            <div className="pb-12 divide-y divide-amber-200/70">
                {preview.map((item, index) => (
                    <div
                        key={item.label}
                        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center px-6 py-10"
                    >
                        {/* Text Content */}
                        <div className={`space-y-4 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                            <h2 className="text-2xl md:text-3xl font-bold text-[var(--fest-bandhani)]">
                                {item.label}
                            </h2>
                            <p className="text-sm md:text-base leading-relaxed text-[var(--text-night)]/80">
                                {item.para}
                            </p>

                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 list-disc pl-5 text-sm md:text-base text-[var(--text-night)]/80">
                                {item.points.map((point, i) => (
                                    <li key={i}>{point}</li>
                                ))}
                            </ul>

                            <div className="flex flex-wrap gap-3 pt-2">
                                <Link
                                    to="/online-safari-booking"
                                    state={{ mode: 'inquiry' }}
                                    className="px-5 py-2.5 rounded-md border border-[var(--fest-bandhani)] text-[var(--fest-bandhani)] font-medium cursor-pointer hover:bg-[var(--fest-bandhani)] hover:text-white transition"
                                >
                                    Inquiry Now
                                </Link>
                                <Link
                                    to="/online-safari-booking"
                                    state={{ package: { label: item.label } }}
                                    className="px-5 py-2.5 rounded-md bg-[var(--cta-marigold-dark)] text-white font-medium cursor-pointer hover:opacity-90 transition inline-block"
                                >
                                    Book Now
                                </Link>
                            </div>
                        </div>

                        {/* Image */}
                        <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                            <img
                                src={item.img}
                                alt={item.label}
                                className="w-full h-72 md:h-96 object-cover rounded-xl"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}