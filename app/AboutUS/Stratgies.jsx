// components/Strategies.tsx
"use client";
import Image from "next/image";

const items = [
  { title: "Sustainable Impact", src: "/img/impact.png", alt: "Sustainable Impact icon" },
  { title: "Organizational Excellence", src: "/img/org-excellence.png", alt: "Organizational Excellence icon" },
  { title: "Financial Effectiveness", src: "/img/finance.png", alt: "Financial Effectiveness icon" },
];

export default function Strategies() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:py-16 lg:py-20">
      <h2 className="text-center text-4xl font-extrabold tracking-wide text-[#2A2A72] sm:text-5xl">
        STRATEGIES
      </h2>

      {/* Mobile: 1 column, Desktop (md+): 3 columns */}
      <div className="mt-12 grid grid-cols-1  md:grid-cols-3">
        {items.map((it) => (
          <article key={it.title} className="flex flex-col items-center text-center">
            {/* icon only (no circle) */}
            <Image
              src={it.src}
              alt={it.alt}
              width={140}
              height={140}
              className="h-50 w-50 sm:h-28 sm:w-28 object-contain transition-transform duration-200 hover:scale-105"
              priority
            />
            <h3 className="mt-5 text-base sm:text-lg font-medium text-gray-600">
              {it.title}
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}
