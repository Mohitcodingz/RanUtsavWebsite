import React, { useState } from 'react';

import Footer from '../../components/footer/Footer'
import ContactUsContext from '../../components/ContactUsContext'
import { FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";;
import { FaAddressCard } from "react-icons/fa6";
export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    requirements: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Safari Inquiry Submitted:', formData);
  };

  return (
    <section className="bg-[#f7f8f4] min-h-screen  text-slate-800">
      <ContactUsContext />
      <div className="max-w-6xl mx-auto mb-[40px]">

        {/* Page Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          {/* <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0b3d2c] tracking-tight">
            Contact Kaziranga Safari Desk
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Reach out to our certified safari booking coordinators for zone recommendations,
            forest department permits, or customized wildlife tours.
          </p> */}
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Helpline Info + Working Hours */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-7">
              <h2 className="text-lg font-bold text-[#0b3d2c] pb-4 mb-5 border-b border-slate-100">
                Helpline &amp; Information
              </h2>

              <div className="space-y-5">
                {/* WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-100/80 text-amber-800 flex items-center justify-center shrink-0">
                    {/* <MessageSquare className="w-5 h-5" /> */}
                    <FaWhatsapp />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      WhatsApp &amp; Tour Planning
                    </h3>
                    <a
                      href="tel:+919286543583"
                      className="text-sm font-semibold text-amber-800 hover:underline mt-0.5 inline-block"
                    >
                      +91- 9286543583
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    {/* <Mail className="w-5 h-5" /> */}
                    <MdEmail />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Email Inquiries</h3>
                    <a
                      href="mailto:contact@kazirangaparkonline.in"
                      className="text-sm text-slate-600 hover:text-slate-900 hover:underline mt-0.5 inline-block break-all"
                    >
                      contact@kazirangaparkonline.in
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                    {/* <MapPin className="w-5 h-5" /> */}
                    <FaAddressCard />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 uppercase">
                      DESTINATION TOURISM
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mt-0.5">
                      HOUSE NO-C-114-C-51 GALI-B SINGH USMANPUR, USMANPUR DELHI-110053,
                      Usmanpur, New Delhi, Shahdara, Delhi, 110053
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Working Hours Box */}
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 flex items-start gap-3">
              {/* <Clock className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" /> */}
              <div className="text-sm">
                <p className="font-bold text-emerald-950">Working Hours:</p>
                <p className="text-emerald-900 mt-0.5">
                  7:00 AM to 9:00 PM (Monday to Sunday, All 7 Days Operational)
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Online Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
            <h2 className="text-lg sm:text-xl font-bold text-[#0b3d2c]">
              Send Online Safari Inquiry
            </h2>
            <p className="text-sm text-slate-600 mt-1 mb-6">
              Fill in your travel preferences and our coordinator will respond with zone
              availability and price quotation.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Mobile number"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email address"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Travel Plan &amp; Requirements
                </label>
                <textarea
                  name="requirements"
                  rows={4}
                  value={formData.requirements}
                  onChange={handleChange}
                  placeholder="Preferred dates, number of travelers, preferred safari vehicle (Jeep / Elephant), resort preferences..."
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-800"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#0b532b] hover:bg-[#084222] text-white font-bold text-xs sm:text-sm uppercase tracking-wider py-3.5 px-6 rounded-lg inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {/* <Send className="w-4 h-4" /> */}
                <span>Send Safari Inquiry</span>
              </button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </section>
  );
}