import React from 'react'
import { Link } from 'react-router-dom'
import data from '../../data/TourPackages.json'
import { IoMoonOutline } from "react-icons/io5";
export default function PackageCard() {
    return (
        <div className="flex flex-rows justify-center items-center gap-[60px] ">
            {
                data.map((e) => {
                    return (
                        <div key={e.id} className='  w-[380px] h-auto p-5 rounded-[25px] hover: bg-[var(--nav-cream-top)]  '>
                            <div className='relative mb-5'>
                                <img src={e.img} alt="packageImages" className=' brightness-75 w-full h-[250px] object-cover object-center rounded-[20px] overflow-hidden' />
                                <h2 className='absolute inset-0 flex items-end justify-end text-white text-[22px] font-bold mr-5 mb-5'>Starts From <br /> Rs. {e.price}*</h2>
                            </div>
                            <span className='flex flex-row items-center justify-start mb-5'><IoMoonOutline />&nbsp;{e.days}</span>
                            <div className='flex flex-rows items-center justify-between'>
                                <Link
                                    to="/online-safari-booking"
                                    state={{ mode: 'inquiry' }}
                                    className='w-auto h-auto rounded-[10px] text-white-800 bg-red-500 p-2 text-white hover:cursor-pointer'>Inquiry Now</Link>
                                <Link
                                    to="/online-safari-booking"
                                    state={{ package: { label: e.days, price: e.price } }}
                                    className='min-w-[100px] text-center w-auto h-auto rounded-[10px] text-white-800 bg-red-500 p-2 text-white hover:cursor-pointer'>Book Now</Link>
                            </div>
                        </div>
                    )
                })
            }
        </div>
    )
}