// components/Values.tsx
"use client";
import { Lightbulb, Users, HeartHandshake, Handshake, Star, Eye } from "lucide-react";

const navy = "#121235";
const gold = "#ddba3a";

const items = [
  { 
    title: "Motivation", 
    icon: <Lightbulb size={45} strokeWidth={3} color={navy} />,
    primaryColor: navy,
    secondaryColor: navy
  },
  { 
    title: "Teamwork", 
    icon: <Users size={45} strokeWidth={3} color={navy} />,
    primaryColor: navy,
    secondaryColor: navy
  },
  { 
    title: "Giving", 
    icon: <HeartHandshake size={45} strokeWidth={3} color={navy} />,
    primaryColor: navy,
    secondaryColor: navy
  },
  { 
    title: "Commitment", 
    icon: <Handshake size={45} strokeWidth={3} color={navy} />,
    primaryColor: navy,
    secondaryColor: navy
  },
  { 
    title: "Excellence", 
    icon: <Star size={45} strokeWidth={3} fill="none" stroke={navy} />,
    primaryColor: navy,
    secondaryColor: navy
  },
  { 
    title: "Transparency", 
    icon: <Eye size={45} strokeWidth={3} color={navy} />,
    primaryColor: navy,
    secondaryColor: navy
  },
];

export default function Values() {
  return (
    <section className="ul-section-spacing ul-inner-container">
      <div className="ul-section-heading-center">
        <h2 className="ul-section-title" style={{ textAlign: "center" }}>
          VALUES
        </h2>
      </div>

      {/* Mobile: 1 column, Desktop (md+): 6 columns */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6" style={{ marginTop: "clamp(20px, 2.1vw, 40px)" }}>
        {items.map((it) => (
          <article 
            key={it.title} 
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
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--ul-primary)";
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0px 8px 50px rgba(221, 186, 58, 0.15)";
              const iconCircle = e.currentTarget.querySelector('[data-icon-circle]');
              if (iconCircle) {
                iconCircle.style.transform = "scale(1.15)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "transparent";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0px 4px 40px rgba(0, 0, 0, 0.06)";
              const iconCircle = e.currentTarget.querySelector('[data-icon-circle]');
              if (iconCircle) {
                iconCircle.style.transform = "scale(1)";
              }
            }}
          >
            <div className="ul-feature-icon" style={{ marginBottom: "clamp(15px, 1.26vw, 24px)" }}>
              <div
                data-icon-circle
                style={{
                  width: "clamp(90px, 5.79vw, 110px)",
                  height: "clamp(90px, 5.79vw, 110px)",
                  borderRadius: "50%",
                  background: "var(--white)",
                  border: `2px solid ${navy}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.1)",
                  transition: "transform 0.3s ease",
                }}
              >
                <div style={{ color: it.primaryColor }}>
                  {it.icon}
                </div>
              </div>
            </div>
            <h3 className="ul-feature-title" style={{ color: "var(--ul-black)", marginBottom: 0, marginTop: "clamp(10px, 0.79vw, 15px)" }}>
              {it.title}
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}
