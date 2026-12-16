import { useLocation } from 'react-router-dom'
import Footer from '../components/footer/Footer'

export default function SafariBooking() {
    const location = useLocation()
    const isInquiry = location.state?.mode === 'inquiry'
    const selectedPackage = location.state?.package

    const handleSubmit = (event) => {
        event.preventDefault()
        const values = new FormData(event.currentTarget)
        const details = [
            `Name: ${values.get('fullName')}`,
            `Phone: ${values.get('phone')}`,
            `Email: ${values.get('email')}`,
            `Preferred date: ${values.get('date')}`,
            `Guests: ${values.get('guests')}`,
            `Safari preference: ${values.get('safariType')}`,
            `Additional requirements: ${values.get('requirements') || 'None'}`,
            selectedPackage?.label ? `Selected package: ${selectedPackage.label}` : '',
        ].filter(Boolean).join('\n')
        const subject = isInquiry ? 'Safari Inquiry' : 'Safari Booking Request'
        window.location.href = `mailto:contact@kazirangaparkonline.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details)}`
    }

    return (
        <main className="min-h-screen bg-[#f7f8f4] text-slate-800">
            <section className="max-w-3xl mx-auto px-5 py-10 sm:py-14">
                <div className="text-center mb-8">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0b532b]">
                        {isInquiry ? 'Safari Inquiry' : 'Online Safari Booking'}
                    </p>
                    <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0b3d2c]">
                        {isInquiry ? 'Tell Us Your Travel Plan' : 'Plan Your Safari'}
                    </h1>
                    <p className="mt-3 text-sm sm:text-base text-slate-600">
                        Share your preferred date and travel details. Our team will contact you with availability and the next steps.
                    </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">
                    {selectedPackage?.label && (
                        <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-100 px-4 py-3 text-sm text-emerald-950">
                            <span className="font-bold">Selected package:</span> {selectedPackage.label}
                            {selectedPackage.price && ` - ${selectedPackage.price}`}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <p className="sm:col-span-2 -mb-1 text-sm text-slate-600">
                                Submitting opens your email app with these details ready to send.
                            </p>
                            <label className="sm:col-span-2 text-sm font-semibold text-slate-700">
                                Full Name *
                                <input
                                    type="text"
                                    name="fullName"
                                    required
                                    placeholder="Enter your full name"
                                    className="mt-2 w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800"
                                />
                            </label>

                            <label className="text-sm font-semibold text-slate-700">
                                Phone Number *
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    placeholder="+91"
                                    className="mt-2 w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800"
                                />
                            </label>

                            <label className="text-sm font-semibold text-slate-700">
                                Email Address *
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    placeholder="you@example.com"
                                    className="mt-2 w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800"
                                />
                            </label>

                            <label className="text-sm font-semibold text-slate-700">
                                Preferred Date *
                                <input
                                    type="date"
                                    name="date"
                                    required
                                    className="mt-2 w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800"
                                />
                            </label>

                            <label className="text-sm font-semibold text-slate-700">
                                Number of Guests *
                                <input
                                    type="number"
                                    name="guests"
                                    required
                                    min="1"
                                    defaultValue="1"
                                    className="mt-2 w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800"
                                />
                            </label>

                            <label className="sm:col-span-2 text-sm font-semibold text-slate-700">
                                Safari Preference
                                <select
                                    name="safariType"
                                    defaultValue="Jeep Safari"
                                    className="mt-2 w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800"
                                >
                                    <option>Jeep Safari</option>
                                    <option>Elephant Safari</option>
                                    <option>Need Recommendation</option>
                                </select>
                            </label>

                            <label className="sm:col-span-2 text-sm font-semibold text-slate-700">
                                Additional Requirements
                                <textarea
                                    name="requirements"
                                    rows="3"
                                    placeholder="Preferred zone, pickup location, or other details"
                                    className="mt-2 w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800"
                                />
                            </label>

                            <button
                                type="submit"
                                className="sm:col-span-2 w-full rounded-lg bg-[#0b532b] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-[#084222] transition-colors"
                            >
                                {isInquiry ? 'Send Safari Inquiry' : 'Request Safari Booking'}
                            </button>
                    </form>
                </div>
            </section>
            <Footer />
        </main>
    )
}
