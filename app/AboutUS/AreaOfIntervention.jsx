// components/AreaOfIntervention.jsx
"use client";
import Image from "next/image";

export default function AreaOfIntervention({
  items = [
    {
      percent: 76.77,
      icon: "/img/intervention-education.png", // ← put your icon here
      alt: "Education",
      side: "left", // percent block on the LEFT
    },
    {
      percent: 23.23,
      icon: "/img/intervention-community.png", // ← put your icon here
      alt: "Community",
      side: "right", // percent block on the RIGHT
    },
  ],
}) {
  const navy = "#2A2A72";
  const gold = "#F4C430";

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:py-16 lg:py-20 wow animate__fadeInUp">
      <h2 className="text-center text-4xl font-extrabold tracking-wide text-[color:#2A2A72] sm:text-5xl">
        AREA OF INTERVENTION
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        {items.map((it, i) => (
          <div key={i} className="relative isolate">
            {/* Base pill card */}
            <div
              className="
                relative rounded-3xl bg-white/90 p-6 sm:p-8
                shadow-[0_12px_30px_rgba(0,0,0,0.08)] ring-1 ring-black/5
                overflow-hidden
              "
            >
              {/* soft background shimmer */}
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,0.04)_0%,rgba(0,0,0,0.02)_60%,transparent_100%)]" />

              {/* Percentage block */}
              <div
                className={[
                  "flex items-center",
                  it.side === "left" ? "justify-start pr-24 sm:pr-32" : "justify-end pl-24 sm:pl-32",
                ].join(" ")}
              >
                <div className="text-[36px] sm:text-[42px] font-extrabold tracking-tight">
                  <span style={{ color: gold }}>{it.percent.toFixed(2)}</span>
                  <span className="ml-1 align-top text-[24px] sm:text-[28px]" style={{ color: navy }}>
                    %
                  </span>
                  {/* underline accent */}
                  <div className="h-1 w-24 sm:w-28 rounded-full mt-1" style={{ backgroundColor: navy }} />
                </div>
              </div>
            </div>

            {/* Circular icon overlapping the pill */}
            <div
              className={[
                "absolute top-1/2 -translate-y-1/2",
                it.side === "left" ? "left-1/2 -translate-x-1/2 sm:left-1/2" : "right-1/2 translate-x-1/2 sm:right-1/2",
              ].join(" ")}
            >
              <div
                className="
                  grid place-items-center h-40 w-40 sm:h-48 sm:w-48 rounded-full bg-white
                  shadow-[0_12px_28px_rgba(0,0,0,0.12)] ring-1 ring-black/5
                "
              >
                <Image
                  src={it.icon}
                  alt={it.alt}
                  width={128}
                  height={128}
                  className="h-24 w-24 sm:h-28 sm:w-28 object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
