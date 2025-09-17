// components/StrategicGoals.jsx
"use client";
import React from "react";

const palette = {
  navy: "#2A2A72",
  gold: "#F4C430",
};

// Icons (made bigger)
const GearStar = () => (
  <svg viewBox="0 0 64 64" width="60" height="60">
    <path d="M32 10l2 4a18 18 0 0110 6l4-2 3 6-4 2a18 18 0 010 12l4 2-3 6-4-2a18 18 0 01-10 6l-2 4h-6l-2-4a18 18 0 01-10-6l-4 2-3-6 4-2a18 18 0 010-12l-4-2 3-6 4 2a18 18 0 0110-6l2-4h6z" fill="none" stroke={palette.navy} strokeWidth="3" strokeLinejoin="round"/>
    <path d="M32 26l2.4 4.9 5.4.8-3.9 3.8.9 5.5L32 38.8 27.2 41l.9-5.5-3.9-3.8 5.4-.8L32 26z" fill="none" stroke={palette.gold} strokeWidth="3" strokeLinejoin="round"/>
  </svg>
);

const UsersPlus = () => (
  <svg viewBox="0 0 64 64" width="60" height="60">
    <circle cx="24" cy="20" r="8" fill="none" stroke={palette.navy} strokeWidth="3"/>
    <path d="M8 48c2.5-7 9.3-12 16-12s13.5 5 16 12" fill="none" stroke={palette.navy} strokeWidth="3" strokeLinecap="round"/>
    <circle cx="44" cy="22" r="6" fill="none" stroke={palette.navy} strokeWidth="3"/>
    <path d="M50 12v6M47 15h6" stroke={palette.gold} strokeWidth="3" strokeLinecap="round"/>
  </svg>
);

const PieGrowth = () => (
  <svg viewBox="0 0 64 64" width="60" height="60">
    <circle cx="32" cy="32" r="22" fill="none" stroke={palette.navy} strokeWidth="3"/>
    <path d="M32 10a22 22 0 0122 22h-22V10z" fill="none" stroke={palette.gold} strokeWidth="3"/>
  </svg>
);

const ChartUp = () => (
  <svg viewBox="0 0 64 64" width="60" height="60">
    <path d="M10 50h44" stroke={palette.navy} strokeWidth="3" strokeLinecap="round"/>
    <path d="M18 44V34M28 44V28M38 44V23" stroke={palette.navy} strokeWidth="3" strokeLinecap="round"/>
    <path d="M16 30l8-6 7 4 9-9" fill="none" stroke={palette.gold} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ThumbUp = () => (
  <svg viewBox="0 0 64 64" width="60" height="60">
    <path d="M22 28h6l6-12c1-2 4-2 5 0 .7 1.5.3 3.5-.6 5.3L36 28h14c2 0 4 2 4 4v6c0 5-4 8-9 8H24c-2 0-4-2-4-4V30c0-1 1-2 2-2z" fill="none" stroke={palette.navy} strokeWidth="3" strokeLinejoin="round"/>
    <path d="M18 28v18" stroke={palette.gold} strokeWidth="3" strokeLinecap="round"/>
  </svg>
);

const ChatSquare = () => (
  <svg viewBox="0 0 64 64" width="60" height="60">
    <rect x="10" y="12" width="44" height="32" rx="6" fill="none" stroke={palette.navy} strokeWidth="3"/>
    <path d="M22 44l8-8h24" fill="none" stroke={palette.navy} strokeWidth="3" strokeLinejoin="round"/>
  </svg>
);

const UsersGroup = () => (
  <svg viewBox="0 0 64 64" width="60" height="60">
    <circle cx="22" cy="24" r="7" fill="none" stroke={palette.navy} strokeWidth="3"/>
    <circle cx="42" cy="24" r="7" fill="none" stroke={palette.navy} strokeWidth="3"/>
    <path d="M10 46c2-7 8-12 12-12s10 5 12 12M30 46c2-7 8-12 12-12s10 5 12 12" fill="none" stroke={palette.navy} strokeWidth="3" strokeLinecap="round"/>
  </svg>
);

const goals = [
  { title: "Maximizing the Impact of Grants", icon: <GearStar /> },
  { title: "Building Effective Partnerships", icon: <UsersPlus /> },
  { title: "Empowerment of Benefiting Entities", icon: <PieGrowth /> },
  { title: "Excellence in Grants", icon: <ChartUp /> },
  { title: "Excellence in Institutional Work", icon: <ThumbUp /> },
  { title: "Effective Contribution to Human Development", icon: <ChatSquare /> },
  { title: "Identify the Needs of the Community", icon: <UsersGroup /> },
];

export default function StrategicGoals() {
  return (
    <section className="mx-auto  max-w-7xl px-6 py-16 md:py-20">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-5">
        {/* Left side */}
        <div className="md:col-span-2">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            <span className="block text-[#2A2A72]">NAMA</span>
            <span className="block text-[#2A2A72]">FOUNDATION</span>
            <span className="mt-2 block text-[#F4C430]">STRATEGIC</span>
            <span className="block text-[#F4C430]">GOALS</span>
          </h2>
          <p className="mt-6 text-[15px] leading-7 text-gray-600">
            The strategic goals provide a structured process that defines NAMA Foundation’s success.
            These goals guide the operational and programmatic steps to get there, coordinate resources,
            and align teams to meet targets within a specific timeline.
          </p>
        </div>

        {/* Right side */}
        <div className="md:col-span-3">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {goals.map((g) => (
              <li key={g.title} className="flex flex-col items-center text-center space-y-4">
                <div className="transition-transform duration-200 hover:scale-110">
                  {g.icon}
                </div>
                <p className="text-[15px] leading-6 text-[#2D2A3A]">{g.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
