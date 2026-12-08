import React from 'react'

export default function MapsData() {
    return (
            <section className="w-full px-6 py-12">
                <div className="max-w-6xl mx-auto">
                    <div className="w-full h-[450px] md:h-[500px] rounded-2xl overflow-hidden">
                        <iframe
                            title="Rann of Kutch Map"
                            src="https://maps.google.com/maps?q=Rann+of+Kutch,+Gujarat&z=10&output=embed"
                            className="w-full h-full border-0"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </section>
    )
}
