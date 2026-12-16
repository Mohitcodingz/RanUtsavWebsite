import React from 'react'
import { Link } from 'react-router-dom'
import { FiPhone, FiMapPin } from 'react-icons/fi'

export default function Footer() {
    return (
        <footer className="w-full bg-[var(--nav-cream-top)] border-t border-amber-200/80 text-[var(--text-night)]">
            {/* Main 3-Column Footer */}
            <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">

                {/* Column 1: Partner Badges & Disclaimer (5 cols) */}
                <div className="md:col-span-5">
                    {/* Logos Strip (Swap src with your local assets folder path) */}
                    <div className="inline-block bg-white px-4 py-2.5 rounded-lg shadow-xs border border-amber-200/60">
                        <img
                            src="src/assets/img/logo.png"
                            alt="Incredible India, Swachh Bharat, Tripadvisor, IATO"
                            className="h-10 sm:h-11 w-auto object-contain"
                        />
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-[var(--text-night)]/80 max-w-md">
                        Private Tour &amp; Tent City Booking Assistance Website | We provide
                        Rann Utsav booking assistance on a commission basis | Not an
                        official website of Gujarat Tourism or Rann Utsav authorities.
                    </p>
                </div>

                {/* Column 2: Navigate Links (3 cols) */}
                <div className="md:col-span-3">
                    <h3 className="text-lg font-bold text-[var(--fest-bandhani)] mb-5">
                        Navigate
                    </h3>
                    <ul className="space-y-3.5 text-sm sm:text-base font-medium text-[var(--text-night)]/85">
                        <li>
                            <Link
                                to="/"
                                className="hover:text-[var(--cta-marigold-dark)] transition-colors"
                            >
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/packages"
                                className="hover:text-[var(--cta-marigold-dark)] transition-colors"
                            >
                                Rann Utsav Packages
                            </Link>
                        </li>
                        {/* <li>
                            <Link
                                to="/tent-city"
                                className="hover:text-[var(--cta-marigold-dark)] transition-colors"
                            >
                                Tent City Accommodation
                            </Link>
                        </li> */}
                        <li>
                            <Link
                                to="/contactUs"
                                className="hover:text-[var(--cta-marigold-dark)] transition-colors"
                            >
                                Contact Us
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/online-safari-booking"
                                className="hover:text-[var(--cta-marigold-dark)] transition-colors"
                            >
                                Book Safari Online
                            </Link>
                        </li>
                        <li>
                            <Link to='/aboutUs' 
                             className="hover:text-[var(--cta-marigold-dark)] transition-colors"
                            >
                            About Us</Link>
                        </li>
                    </ul>
                </div>

                {/* Column 3: Contact Details & Address (4 cols) */}
                <div className="md:col-span-4">
                    <h3 className="text-lg font-bold text-[var(--fest-bandhani)] mb-5">
                        Contact
                    </h3>

                    <div className="space-y-5">
                        {/* Phone & Email */}
                        <div className="flex items-start gap-3">
                            <FiPhone className="mt-1 shrink-0 text-lg text-[var(--fest-bandhani)]" />
                            <div className="text-sm sm:text-base">
                                <p className="font-semibold text-[var(--text-night)]">
                                    Contact Details
                                </p>
                                <p className="mt-1 text-[var(--text-night)]/85">
                                    <a
                                        href="tel:+919873398995"
                                        className="hover:text-[var(--cta-marigold-dark)] transition-colors"
                                    >
                                        +91- 9873398995
                                    </a>
                                    <span className="mx-2 text-[var(--text-night)]/40">|</span>
                                    <a
                                        href="tel:+919599553197"
                                        className="hover:text-[var(--cta-marigold-dark)] transition-colors"
                                    >
                                        +91- 9599553197
                                    </a>
                                </p>
                                <a
                                    href="mailto:contact@globaltourismindia.com"
                                    className="mt-1 inline-block text-[var(--text-night)]/85 hover:text-[var(--cta-marigold-dark)] transition-colors"
                                >
                                    contact@globaltourismindia.com
                                </a>
                            </div>
                        </div>

                        {/* Office Address */}
                        <div className="flex items-start gap-3">
                            <FiMapPin className="mt-1 shrink-0 text-lg text-[var(--fest-bandhani)]" />
                            <div className="text-sm sm:text-base">
                                <p className="font-semibold text-[var(--text-night)]">
                                    Address
                                </p>
                                <p className="mt-1 leading-relaxed text-[var(--text-night)]/85">
                                    314, Laxmi Deep Building, District Centre, Laxmi Nagar, New
                                    Delhi, India - 110092
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Bottom Copyright Bar */}
            <div className="border-t border-amber-200/80 py-4 px-6 text-center text-sm text-[var(--text-night)]/75">
                <p>Copyright © 2026 - Rann Utsav. All Rights Reserved.</p>
            </div>
        </footer>
    )
}