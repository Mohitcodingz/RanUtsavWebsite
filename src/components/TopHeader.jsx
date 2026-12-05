import React from 'react'
import { FaPhoneAlt, FaCalendarAlt } from "react-icons/fa";

export default function TopHeader() {
    return (
        <div className="bg-gradient-to-r from-[var(--cta-marigold-dark)] to-[var(--cta-marigold-mid)] w-full h-[55px] flex flex-row items-center justify-between px-6 md:px-14 text-[var(--bg-salt)] text-sm font-medium">
            <p className="flex items-center gap-2.5">
                <FaCalendarAlt />
                <span>1st  Nov 2026 - 7th March 2027</span>
            </p>

            <div className="flex flex-row items-center gap-6">
                <a href="tel:9213006576" className="flex items-center gap-2 hover:underline">
                    <FaPhoneAlt />
                    <span>24x7: 9213006576</span>
                </a>
                <button className="px-4 py-2 rounded-md text-[var(--bg-salt)] bg-[var(--fest-bandhani)] hover:brightness-110 transition font-semibold shadow-sm cursor-pointer">
                    Book Online
                </button>
            </div>
        </div>
    )
}