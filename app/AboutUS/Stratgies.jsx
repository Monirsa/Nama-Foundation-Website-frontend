// components/Strategies.tsx
"use client";
import { TrendingUp, Users, Shield, DollarSign } from "lucide-react";

const navy = "#121235";
const gold = "#ddba3a";

const items = [
  { 
    title: "Sustainable Impact", 
    icon: <TrendingUp size={50} strokeWidth={3} color={navy} />,
    primaryColor: navy,
    secondaryColor: navy
  },
  { 
    title: "Organizational Excellence", 
    icon: <Users size={50} strokeWidth={3} color={navy} />,
    primaryColor: navy,
    secondaryColor: navy
  },
  { 
    title: "Financial Effectiveness", 
    icon: (
      <div style={{ position: "relative", display: "inline-block" }}>
        <Shield size={50} strokeWidth={3} stroke={navy} fill="none" />
        <DollarSign 
          size={24} 
          strokeWidth={3.5} 
          style={{ 
            position: "absolute", 
            top: "50%", 
            left: "50%", 
            transform: "translate(-50%, -50%)",
            color: navy
          }} 
        />
      </div>
    ),
    primaryColor: navy,
    secondaryColor: navy
  },
];

export default function Strategies() {
  return (
    <section className="ul-section-spacing ul-inner-container">
      <div className="ul-section-heading-center">
        <h2 className="ul-section-title" style={{ textAlign: "center" }}>
          STRATEGIES
        </h2>
      </div>

      {/* Mobile: 1 column, Desktop (md+): 3 columns */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3" style={{ marginTop: "clamp(20px, 2.1vw, 40px)" }}>
        {items.map((it) => (
          <article 
            key={it.title} 
            className="ul-feature"
            style={{
              background: "var(--white)",
              borderRadius: "20px",
              padding: "clamp(30px, 2.63vw, 50px) clamp(20px, 1.58vw, 30px)",
              textAlign: "center",
              transition: "0.4s ease",
              border: "1px solid transparent",
              boxShadow: "0px 4px 40px rgba(0, 0, 0, 0.06)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--ul-primary)";
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0px 8px 50px rgba(221, 186, 58, 0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "transparent";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0px 4px 40px rgba(0, 0, 0, 0.06)";
            }}
          >
            <div 
              className="ul-feature-icon" 
              style={{ 
                marginBottom: "clamp(15px, 1.58vw, 30px)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: "clamp(100px, 6.32vw, 120px)",
                  height: "clamp(100px, 6.32vw, 120px)",
                  borderRadius: "50%",
                  background: "var(--white)",
                  border: `2px solid ${navy}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.1)",
                  transition: "transform 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                <div style={{ color: it.primaryColor }}>
                  {it.icon}
                </div>
              </div>
            </div>
            <h3 className="ul-feature-title" style={{ color: "var(--ul-black)", marginBottom: 0 }}>
              {it.title}
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}
