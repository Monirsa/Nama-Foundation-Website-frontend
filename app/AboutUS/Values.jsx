// components/Values.tsx
"use client";
import Image from "next/image";

const items = [
  { title: "Motivation", src: "/img/motivation.png", alt: "Motivation icon" },
  { title: "Teamwork", src: "/img/teamwork.png", alt: "Teamwork icon" },
  { title: "Giving", src: "/img/giving.png", alt: "Giving icon" },
  { title: "Commitment", src: "/img/commitment.png", alt: "Commitment icon" },
  { title: "Excellence", src: "/img/excellence.png", alt: "Excellence icon" },
  { title: "Transparency", src: "/img/transparency.png", alt: "Transparency icon" },
];

export default function Values() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:py-16 lg:pb-20 ">
      <h2 className="text-center text-4xl font-extrabold tracking-wide text-[#2A2A72] sm:text-5xl">
        VALUES
      </h2>

      {/* Mobile: 1 column, Desktop (md+): 5 columns */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-6">
        {items.map((it) => (
          <article key={it.title} className="flex flex-col items-center text-center">
            <Image
              src={it.src}
              alt={it.alt}
              width={120}
              height={120}
              className="h-62 w-62 sm:h-28 sm:w-28 object-contain transition-transform duration-200 hover:scale-105"
              priority
            />
            <h3 className="mt-4 text-base sm:text-lg font-medium text-gray-600">
              {it.title}
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}
