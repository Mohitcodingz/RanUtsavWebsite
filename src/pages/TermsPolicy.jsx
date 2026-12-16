import React from 'react';

const CANCELLATION_SLABS = [
    '30 days prior to arrival - 10% of the tour cost.',
    '15 days to 29 days prior to arrival - 30% of the tour cost.',
    '07 days to 14 days prior to arrival - 40% of the tour cost.',
    '02 days to 06 days prior to arrival - 50% of the tour cost.',
    'Less than 48 hours or no show - NO REFUND.',
];

export default function TermsPolicy() {
    return (
        <section className="bg-[#f7f8f4] min-h-screen py-10 sm:py-14 px-4 sm:px-6 lg:px-8 text-slate-700">
            <div className="max-w-4xl mx-auto bg-white border border-slate-200/80 rounded-xl shadow-sm p-6 sm:p-10 space-y-8 text-sm leading-relaxed">
                {/* 1. Payments */}
                <div>
                    <h2 className="text-base sm:text-lg font-bold text-[#0b3d2c] mb-2.5">
                        1. Payments
                    </h2>
                    <p>
                        In order to purchase tour packages or our related services through our website, we
                        collect some advance payment as to hold the booking on a confirmed basis and the rest
                        of the package cost can be paid upon arrival to the destination but before the
                        commencement of our services. We hold the sole right to decide upon the mode of
                        payment and the amount to be paid in advance. It varies according to the nature of
                        services we offer. Full payment is required to be sent in advance during the peak
                        season of Corbett Tourism (X-mas, New Year &amp; Festival Time) to hold the booking of
                        hotels and resorts. DESTINATION TOURISM reserves the right to change/modify or
                        terminate the offer any time at its own discretion and without any prior notice. In
                        case of unavailability in mentioned hotels, alternate accommodation will be arranged
                        in a similar category hotel.
                    </p>
                </div>

                {/* 2. Mode of Payment */}
                <div>
                    <h2 className="text-base sm:text-lg font-bold text-[#0b3d2c] mb-2.5">
                        2. Mode of Payment
                    </h2>
                    <p>
                        Our user friendly website provides option for overseas advance payment through online
                        transfer to our bank through net banking, Master/Visa debit or credit card. Foreign
                        nationals can make payment through currency notes / traveler cheque or through
                        master/visa American Express Credit Card. Please note that in case of payment made
                        through credit card, the bank charges as applicable would be added to the total amount
                        and will be paid at the same.
                    </p>
                </div>

                {/* 3. Cancellation Policy */}
                <div>
                    <h2 className="text-base sm:text-lg font-bold text-[#0b3d2c] mb-2.5">
                        3. Policy Regarding Cancellation / No Show / Early Departure
                    </h2>
                    <p className="mb-3">
                        In case if you are postponing or cancelling your tour/travel due to any unavoidable
                        reasons, you must intimate us in writing. Please make it sure that cancellation
                        charges would be effective from the date we receive your mail in writing. Following
                        cancellation policy would be applicable:
                    </p>
                    <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
                        {CANCELLATION_SLABS.map((slab) => (
                            <li key={slab}>{slab}</li>
                        ))}
                    </ul>
                </div>

                {/* 4. Non-refundable safaris */}
                <div>
                    <h2 className="text-base sm:text-lg font-bold text-[#0b3d2c] mb-2.5">
                        4. Jeep Safari &amp; Canter Safari are non refundable
                    </h2>
                    <p>
                        In case of peak season - weekends or weekdays (Holi, Diwali, X&apos;Mas &amp; New
                        Year) hotel/Forest Lodges bookings separate cancellation policy is applicable (which
                        would be advised as and when required).
                    </p>
                </div>

                {/* 5. Liabilities & Limitations */}
                <div>
                    <h2 className="text-base sm:text-lg font-bold text-[#0b3d2c] mb-2.5">
                        5. Our Liabilities and Limitations
                    </h2>
                    <p>
                        Please note that after you finalize the tour/service cost and in case if there are any
                        hikes in permit fees of safaris/museums, taxes, fuel cost or guide charges decided by
                        the Govt of India, the same would be charged as extra.
                    </p>
                </div>

                {/* Important Note Callout */}
                <div className="bg-slate-50 border-l-4 border-[#0b532b] rounded-r-lg p-5">
                    <h3 className="text-sm font-bold text-[#0b3d2c] mb-1">Important Note</h3>
                    <p className="text-slate-700">
                        In case your safari is not booked due to reasons like technical error or
                        non-availability of seat, we will refund the whole amount in your given bank account.
                        The same would be communicated accordingly.
                    </p>
                </div>

                <hr className="border-slate-200" />

                {/* Privacy Policy */}
                <div>
                    <h2 className="text-base sm:text-lg font-bold text-[#0b3d2c] mb-2.5">
                        Privacy Policy
                    </h2>
                    <p>
                        First of all we would like to thank you for visiting our website. We respect the
                        privacy data of our online customers. We assure that the personal information provided
                        will be used for the purpose specified only. We always respect your privacy and
                        understand the need to protect the personally identifiable information or any
                        information by which you can be identified, such as name, address and mobile number you
                        share with us. Your access of the website and use of our services are governed by the
                        following terms and conditions incorporated under our company policy. If you make any
                        transaction on the website, you abide by the policies that are applicable to our
                        website for such transactions.
                    </p>
                </div>
            </div>
        </section>
    );
}