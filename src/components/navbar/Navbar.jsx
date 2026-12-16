import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
    return (
        <nav className="w-full h-14 bg-gradient-to-b from-[var(--nav-cream-top)] to-[var(--nav-cream-bottom)] border-b border-amber-200/80 flex flex-row items-center justify-center gap-9 text-[var(--text-night)] font-medium ">
            <Link to="/" className="hover:text-[var(--fest-bandhani)] transition-colors">Homepage</Link>
            <Link to="/accommodation" className="hover:text-[var(--fest-bandhani)] transition-colors">Accommodation</Link>
            <Link to="/packages" className="hover:text-[var(--fest-bandhani)] transition-colors">Packages</Link>
            <Link to="/specialDates" className="hover:text-[var(--fest-bandhani)] transition-colors">Special Dates</Link>
            <Link to="/contactUs" className="hover:text-[var(--fest-bandhani)] transition-colors">Contact Us</Link>
            {/* <Link to="/online-safari-booking" className="hover:text-[var(--fest-bandhani)] transition-colors">Book Safari</Link> */}
            {/* <Link to="/aboutUs" className='hover:text-[var(--fest-bandhani)] transition-colors'>About Us</Link> */}
        </nav>
    )
}