import { LuCoffee, LuCroissant, LuSoup, LuCupSoda, LuUtensilsCrossed } from "react-icons/lu";
import { useState } from "react";
import { Link } from "react-router-dom";
const MEALS = [
    { time: '6:00 - 6:30', label: 'Morning Tea', Icon: LuCoffee },
    { time: '07:30 - 10:00', label: 'Breakfast', Icon: LuCroissant },
    { time: '12:30 - 14:30', label: 'Lunch', Icon: LuSoup },
    { time: '16:00 - 17:00', label: 'Hi-tea', Icon: LuCupSoda },
    { time: '19:30 - 22:00', label: 'Dinner', Icon: LuUtensilsCrossed },
];
const PACKAGES = {
    1: {
        label: '1 Night / 2 Days',
        plan: 'White Rann Sunset, cultural evening, and Bhuj sightseeing (Swaminarayan Temple & Kutch Museum).',
        rates: [
            { name: 'Non-AC Swiss Cottage', price: '₹6,300' },
            { name: 'Deluxe AC Swiss Cottage', price: '₹8,300' },
            { name: 'Premium Tent', price: '₹9,300' },
            { name: 'Super Premium Tent', price: '₹10,300' },
            { name: 'Rajwadi Suite (2 Pax)', price: '₹35,000' },
            { name: 'Darbari Suite (4 Pax)', price: '₹70,000' },
        ],
    },
    2: {
        label: '2 Nights / 3 Days',
        plan: 'White Rann Sunset & Sunrise, Kala Dungar, Gandhi Nu Gaam, cultural show, and Bhuj sightseeing.',
        rates: [
            { name: 'Non-AC Swiss Cottage', price: '₹12,600' },
            { name: 'Deluxe AC Swiss Cottage', price: '₹16,600' },
            { name: 'Premium Tent', price: '₹18,600' },
            { name: 'Super Premium Tent', price: '₹20,600' },
            { name: 'Rajwadi Suite (2 Pax)', price: '₹70,000' },
            { name: 'Darbari Suite (4 Pax)', price: '₹1,40,000' },
        ],
    },
    3: {
        label: '3 Nights / 4 Days',
        plan: 'Everything in 2 Nights plus Dholavira Excavation Site & sunset drive along Road to Heaven.',
        rates: [
            { name: 'Non-AC Swiss Cottage', price: '₹18,900' },
            { name: 'Deluxe AC Swiss Cottage', price: '₹24,900' },
            { name: 'Premium Tent', price: '₹27,900' },
            { name: 'Super Premium Tent', price: '₹30,900' },
            { name: 'Rajwadi Suite (2 Pax)', price: '₹1,05,000' },
            { name: 'Darbari Suite (4 Pax)', price: '₹2,10,000' },
        ],
    },
};

export default function PackageTable() {
    const [nights, setNights] = useState(2);
    const current = PACKAGES[nights];

    return (
        <div className="max-w-5xl mx-auto px-4 py-10 space-y-6 text-slate-800">
            {/* Header */}
            <div className="text-center space-y-1">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                    Rann Utsav Tour Packages (2026–27)
                </h2>
                <p className="text-sm text-slate-500">
                    1 Nov 2026 – 7 Mar 2027 • Tent City, Dhordo (All meals & fixed Bhuj transfers included)
                </p>
            </div>

            {/* Duration Tabs */}
            <div className="flex justify-center gap-2">
                {[1, 2, 3].map((n) => (
                    <button
                        key={n}
                        type="button"
                        onClick={() => setNights(n)}
                        className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${nights === n
                            ? 'bg-[#5C3A21] text-white'
                            : 'bg-[#DFC8B8]/40 text-slate-800 hover:bg-[#DFC8B8]/70'
                            }`}
                    >
                        {PACKAGES[n].label}
                    </button>
                ))}
            </div>

            {/* Short Itinerary Highlight */}
            <p className="text-center text-sm text-slate-700 bg-[#FAF7F4] border border-stone-200 rounded-xl px-4 py-3">
                <strong>Includes:</strong> {current.plan}
            </p>

            {/* Pricing Cards (Replaces Tables) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {current.rates.map((item) => (
                    <div
                        key={item.name}
                        className="bg-white border border-stone-200 rounded-xl p-5 flex flex-col justify-between shadow-sm"
                    >
                        <h3 className="font-bold text-slate-900">{item.name}</h3>
                        <div className="mt-3">
                            <span className="text-2xl font-extrabold text-[#5C3A21]">{item.price}</span>
                            <span className="text-xs text-slate-500 ml-1">
                                {item.name.includes('Suite') ? 'onwards' : '/ person onwards'}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Actions */}
            <div className="flex justify-center gap-3 pt-1">
                <Link
                    to="/online-safari-booking"
                    state={{ mode: 'inquiry' }}
                    className="bg-[#DFC8B8] hover:bg-[#d2b7a5] text-black font-bold text-sm uppercase px-6 py-2.5 rounded-lg cursor-pointer"
                >
                    Inquiry Now
                </Link>
                <Link
                    to="/online-safari-booking"
                    state={{ package: { label: current.label } }}
                    className="bg-[#5C3A21] hover:bg-[#492e1a] text-white font-bold text-sm uppercase px-6 py-2.5 rounded-lg cursor-pointer text-center"
                >
                    Book Now
                </Link>
            </div>

            {/* Compact Info Footer */}
            <div className="text-xs text-slate-500 text-center space-y-1 pt-2 border-t border-stone-200">
                <p>Check-in: 12:30 PM | Check-out: 9:30 AM | GST extra • Higher rates apply on Full Moon, Diwali & 18 Dec – 2 Jan.</p>
                <p>Cancellation: 90% refund (30+ days) • 60% refund (15–29 days) • No refund (&lt;15 days).</p>
            </div>
            <div className="max-w-5xl mx-auto bg-white border border-[#E6D5C7] rounded-2xl px-6 py-8 sm:px-10 sm:py-10">
                {/* Check-in / Check-out Row */}
                <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7">
                    <div className="flex items-baseline gap-2">
                        <span className="text-sm sm:text-base text-slate-800">Check-in:</span>
                        <span className="text-2xl sm:text-4xl font-bold text-[#7A2800] tracking-tight">
                            12:30
                        </span>
                    </div>

                    <span className="hidden sm:block w-px h-8 bg-stone-300" aria-hidden="true" />

                    <div className="flex items-baseline gap-2">
                        <span className="text-sm sm:text-base text-slate-800">Check-out:</span>
                        <span className="text-2xl sm:text-4xl font-bold text-[#7A2800] tracking-tight">
                            09:30
                        </span>
                    </div>
                </div>

                {/* Meal Timings Pill */}
                <div className="flex justify-center mt-6 mb-10">
                    <span className="bg-[#DFCBB5] text-slate-900 text-sm sm:text-base font-medium px-10 py-2 rounded-full">
                        Meal Timings
                    </span>
                </div>

                {/* 5 Meal Timing Items */}
                <div className="flex flex-wrap items-start justify-center md:justify-between gap-y-8 gap-x-6 max-w-4xl mx-auto">
                    {MEALS.map(({ time, label, Icon }) => (
                        <div
                            key={label}
                            className="flex flex-col items-center text-center w-[135px] sm:w-[145px]"
                        >
                            <Icon className="w-11 h-11 text-[#D8C0B0] mb-3" strokeWidth={1.4} />
                            <span className="text-sm sm:text-[15px] font-bold text-[#7A2800]">
                                {time}
                            </span>
                            <span className="text-sm sm:text-base text-slate-800 mt-0.5">
                                {label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}