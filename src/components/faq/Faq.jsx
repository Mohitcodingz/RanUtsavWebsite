import React from 'react'
import questions from '../../data/Faq.json'
import { FaChevronDown } from 'react-icons/fa'

export default function Faq() {
    return (
        <section className="w-full py-14 px-6 bg-[var(--bg-salt)]">
            <div className="max-w-4xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-10">
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[var(--cta-marigold-dark)]">
                        Need Help Planning?
                    </span>
                    <h2 className="mt-1 text-3xl md:text-4xl font-extrabold text-[var(--fest-bandhani)]">
                        Frequently Asked Questions
                    </h2>
                    <div className="w-20 h-1 bg-[var(--cta-marigold-dark)] mx-auto mt-4 rounded-full" />
                </div>

                {/* FAQ Accordion List */}
                <div className="space-y-4">
                    {questions.map((item) => (
                        <details
                            key={item.id}
                            name="faq"
                            className="group rounded-xl border border-amber-200/90 bg-[var(--nav-cream-top)] shadow-sm transition-all duration-200 hover:border-[var(--cta-marigold-dark)] open:bg-white open:border-[var(--cta-marigold-dark)] open:shadow-md"
                        >
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-left text-base sm:text-lg font-bold text-[var(--text-night)] select-none [&::-webkit-details-marker]:hidden">
                                <span>{item.question}</span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs text-[var(--fest-bandhani)] transition-transform duration-200 group-open:rotate-180 group-open:bg-[var(--fest-bandhani)] group-open:text-white">
                                    <FaChevronDown />
                                </span>
                            </summary>

                            <div className="px-6 pb-5 pt-1 text-sm sm:text-base leading-relaxed text-[var(--text-night)]/80 border-t border-amber-200/60">
                                <p className="mt-2">{item.answer}</p>
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    )
}