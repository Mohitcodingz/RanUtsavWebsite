import React from 'react';
import { FaRegCalendarAlt } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { IoIosPhonePortrait } from "react-icons/io";
import { MdEmail } from "react-icons/md";

const dates = {
    2026: [
        {
            label: "November 2026",
            points: [
                { range: "8th to 14th Nov 2026", event: "Diwali Dates" },
                { range: "22nd to 25th Nov 2026", event: "Full Moon" },
            ],
        },
        {
            label: "December 2026",
            points: [
                { range: "21st to 24th Dec 2026", event: "Full Moon" },
                { range: "18th Dec 2026 to 2nd Jan 2027", event: "Christmas" },
            ],
        },
    ],
    2027: [
        {
            label: "January 2027",
            points: [
                { range: "20th to 23rd Jan 2027", event: "Full Moon" },
            ],
        },
        {
            label: "February 2027",
            points: [
                { range: "18th to 21st Feb 2027", event: "Full Moon" },
            ],
        },
    ],
};

export default function SpecialDateMain() {
    return (
        <div className="max-w-5xl mx-auto px-5 py-12 text-slate-800 flex flex-col md:flex-row items-center justify-between gap-10">

            <div className="divide-y divide-stone-200 flex-1 w-full">
                {Object.entries(dates).map(([year, months]) => (
                    <div
                        key={year}
                        className="py-8 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-5 sm:gap-12 items-start"
                    >

                        <div className="flex items-center gap-2.5 text-[#7A2800] sm:w-28 shrink-0">
                            <FaRegCalendarAlt className="text-lg" />
                            <span className="text-xl font-bold">{year}</span>
                        </div>

                        <div className="flex-1 space-y-6">
                            {months.map((item) => (
                                <div key={item.label}>
                                    <h3 className="text-base font-bold text-slate-900 mb-2">
                                        {item.label}
                                    </h3>
                                    <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
                                        {item.points.map((p, i) => (
                                            <li key={i}>
                                                {p.range} -{" "}
                                                <span className="font-semibold text-slate-800">
                                                    {p.event}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex flex-col items-start justify-center h-[200px] w-full md:w-[400px] shrink-0 rounded-[5px] shadow-md bg-white border border-stone-200">
                <div className='flex flex-col text-[15px] pl-[20px] gap-[10px]'>
                    <h3>Rann Utsav Starting from</h3>
                    <span>1st Nov 2026 - 7th March 2027</span>
                    <h1>Rann Utsav Helpline Toll Free Number</h1>
                </div>
                <div className='flex flex-col items-start text-[12px] pl-[20px] pt-[15px] gap-[5px]' >
                    <div className='flex items-center justify-center'><FaPhoneAlt />18002339008</div>
                    <div className='flex items-center justify-center'><IoIosPhonePortrait />9978603454</div>
                    <div className='flex items-center justify-center'><MdEmail />info@rannutsav.com</div>
                </div>
            </div>
        </div>
    );
}