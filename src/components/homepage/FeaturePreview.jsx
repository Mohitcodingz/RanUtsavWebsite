import React from 'react'
import { FaHiking } from "react-icons/fa";
import { VscPercentage } from "react-icons/vsc";
import { SiBytedance } from "react-icons/si";

export default function FeaturePreview() {
  const data = [
    {
      id: 1,
      icons: <FaHiking />,
      label: "Adventure Activities",
      para: "Experience the adrenaline rush"
    },
    {
      id: 2,
      icons: <VscPercentage />,
      label: "Best Package Deals",
      para: "Exclusive seasonal offers & rates"
    },
    {
      id: 3,
      icons: <SiBytedance />,
      label: "Cultural Performances",
      para: "Vibrant folk music & dance nights"
    }
  ]

  return (
    <section className="w-full bg-[var(--nav-cream-top)] border-y border-amber-200/80 py-8 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {data.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 bg-white/80 border border-amber-200 rounded-xl px-6 py-5 shadow-sm hover:shadow-md "
          >
            {/* Icon Badge */}
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-amber-100 text-2xl text-[var(--fest-bandhani)]">
              {item.icons}
            </span>

            {/* Text */}
            <div>
              <h3 className="text-lg font-bold text-[var(--text-night)]">
                {item.label}
              </h3>
              <p className="text-sm text-[var(--text-night)]/75 mt-0.5">
                {item.para}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}