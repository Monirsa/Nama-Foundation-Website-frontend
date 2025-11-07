// components/StrategicGoals.jsx
"use client";
import { Settings, UserPlus, PieChart, TrendingUp, ThumbsUp, MessageSquare, Users } from "lucide-react";
import { useEffect } from "react";

const navy = "#121235";
const gold = "#ddba3a";

const goals = [
  { 
    title: "Maximizing the Impact of Grants", 
    icon: <Settings size={50} strokeWidth={3} color={navy} stroke={navy} fill="none" />,
    primaryColor: navy,
    secondaryColor: navy
  },
  { 
    title: "Building Effective Partnerships", 
    icon: <UserPlus size={50} strokeWidth={3} color={navy} stroke={navy} fill="none" />,
    primaryColor: navy,
    secondaryColor: navy
  },
  { 
    title: "Empowerment of Benefiting Entities", 
    icon: <PieChart size={50} strokeWidth={3} color={navy} stroke={navy} fill="none" />,
    primaryColor: navy,
    secondaryColor: navy
  },
  { 
    title: "Excellence in Grants", 
    icon: <TrendingUp size={50} strokeWidth={3} color={navy} stroke={navy} fill="none" />,
    primaryColor: navy,
    secondaryColor: navy
  },
  { 
    title: "Excellence in Institutional Work", 
    icon: <ThumbsUp size={50} strokeWidth={3} color={navy} stroke={navy} fill="none" />,
    primaryColor: navy,
    secondaryColor: navy
  },
  { 
    title: "Effective Contribution to Human Development", 
    icon: <MessageSquare size={50} strokeWidth={3} color={navy} stroke={navy} fill="none" />,
    primaryColor: navy,
    secondaryColor: navy
  },
  { 
    title: "Identify the Needs of the Community", 
    icon: <Users size={50} strokeWidth={3} color={navy} stroke={navy} fill="none" />,
    primaryColor: navy,
    secondaryColor: navy
  },
];

export default function StrategicGoals() {
  useEffect(() => {
    // Force all SVG paths in feature icons to use navy color
    const style = document.createElement('style');
    style.textContent = `
      .ul-feature-icon svg,
      .ul-feature-icon svg path,
      .ul-feature-icon svg circle,
      .ul-feature-icon svg line,
      .ul-feature-icon svg polyline,
      .ul-feature-icon svg polygon {
        stroke: ${navy} !important;
        fill: none !important;
        color: ${navy} !important;
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <section className="ul-section-spacing ul-inner-container">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-5">
        {/* Left side */}
        <div className="md:col-span-2">
          <h2 className="ul-section-title" style={{ marginBottom: "clamp(20px, 1.58vw, 30px)" }}>
            <span style={{ display: "block", color: "var(--ul-black)" }}>NAMA</span>
            <span style={{ display: "block", color: "var(--ul-black)" }}>FOUNDATION</span>
            <span style={{ display: "block", marginTop: "clamp(5px, 0.42vw, 8px)", color: "var(--ul-primary)" }}>STRATEGIC</span>
            <span style={{ display: "block", color: "var(--ul-primary)" }}>GOALS</span>
          </h2>
          <p className="ul-section-descr" style={{ marginTop: "clamp(20px, 1.58vw, 30px)" }}>
            The strategic goals provide a structured process that defines NAMA Foundation's success.
            These goals guide the operational and programmatic steps to get there, coordinate resources,
            and align teams to meet targets within a specific timeline.
          </p>
        </div>

        {/* Right side */}
        <div className="md:col-span-3">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {goals.map((g) => (
              <li 
                key={g.title} 
                className="ul-feature"
                style={{
                  background: "var(--white)",
                  borderRadius: "20px",
                  padding: "clamp(25px, 2.1vw, 40px) clamp(15px, 1.26vw, 24px)",
                  textAlign: "center",
                  transition: "0.4s ease",
                  border: "1px solid transparent",
                  boxShadow: "0px 4px 40px rgba(0, 0, 0, 0.06)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "clamp(15px, 1.26vw, 24px)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--ul-primary)";
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0px 8px 50px rgba(221, 186, 58, 0.15)";
                  const icon = e.currentTarget.querySelector("svg");
                  if (icon) {
                    icon.style.transform = "scale(1.1)";
                    icon.style.transition = "transform 0.3s ease";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "transparent";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0px 4px 40px rgba(0, 0, 0, 0.06)";
                  const icon = e.currentTarget.querySelector("svg");
                  if (icon) {
                    icon.style.transform = "scale(1)";
                  }
                }}
              >
                <div className="ul-feature-icon" style={{ marginBottom: 0 }}>
                  <div style={{ color: navy }}>
                    {g.icon}
                  </div>
                </div>
                <p className="ul-feature-title" style={{ color: "var(--ul-black)", marginBottom: 0, fontSize: "clamp(13px, 0.84vw, 16px)", lineHeight: "1.5" }}>
                  {g.title}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
