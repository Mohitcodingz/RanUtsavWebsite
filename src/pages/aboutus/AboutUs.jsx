import React from 'react';
import Footer from '../../components/footer/Footer';

const HIGHLIGHTS = [
    {
        tag: 'CERTIFIED',
        title: 'Carefully Selected Stay Options',
        description:
            'Choose from a selection of hotels, wildlife resorts and comfortable stays near Ranthambore National Park. Our team helps to compare accommodation based on location, facilities, meal plans, budget and convenience for safari departures.',
    },
    {
        tag: 'OFFICIAL',
        title: 'Ranthambore Safari Booking Assistance',
        description:
            'Plan your Ranthambore safari booking with assistance for available jeep and canter safari options, subject to permit availability and applicable Forest Department regulations. Our team guides through safari booking requirements, tourism zones, reporting points, entry procedures and other important guidelines.',
    },
    {
        tag: 'CONCIERGE',
        title: 'Dedicated Travel Assistance',
        description:
            'Get end-to-end assistance for the Ranthambore trip, including hotel bookings, safari coordination, customised itineraries, transportation, sightseeing and other travel requirements.',
    },
];

export default function AboutUs() {
    return (
        <div className="text-slate-800">
            {/* Top White Section */}
            <section className="bg-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto ">
                    <div className="text-center mb-8 sm:mb-10">
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#FF0000] tracking-tight">
                            About Us
                        </h1>
                        <p className="mt-3 text-sm sm:text-base text-slate-600">
                            Reliable travel planning and booking assistance for a comfortable and well-organised
                            Ranthambore wildlife holiday.
                        </p>
                    </div>

                    <div className="bg-slate-50/70 border border-slate-200/90 rounded-xl p-6 sm:p-8 space-y-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                        <p>
                            DESTINATION TOURISM is a private travel service provider assisting domestic and
                            international travellers with their Ranthambore National Park safari and tour
                            planning. Our office is located in Delhi, and we provide assistance with safari
                            bookings, hotels, resorts, customised tour packages, transportation and other travel
                            requirements.
                        </p>
                        <p>
                            Please note that DESTINATION TOURISM is a private travel agency and is not the
                            official website of Ranthambore National Park or the Rajasthan Forest Department.
                            Safari permits and entry are governed by the applicable Forest Department rules,
                            availability and booking procedures.
                        </p>
                        <p>
                            Our experienced travel team helps tourists understand the available safari options,
                            tourism zones, entry requirements, reporting procedures and booking guidelines. We
                            also provide practical assistance in selecting suitable accommodation and planning
                            transportation depending on the safari schedule. Providing relentless service to
                            tourists of varied interests, our objective is to make every Ranthambore wildlife
                            tour convenient, transparent and well organised.
                        </p>
                    </div>
                </div>
            </section>

            {/* Bottom Highlights Grid */}
            <section className="bg-[#f7f8f4] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                    {HIGHLIGHTS.map((item) => (
                        <div
                            key={item.title}
                            className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-6 sm:p-7"
                        >
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--fest-bandhani)]">
                                {item.tag}
                            </span>
                            <h2 className="mt-2 text-lg font-bold text-[var(--text-night)] leading-snug">
                                {item.title}
                            </h2>
                            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
            <Footer />
        </div>
    );
}