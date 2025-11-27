// components/AreaOfIntervention.jsx
"use client";
import { GraduationCap, Users } from "lucide-react";

const navy = "#121235";
const gold = "#ddba3a";
const teal = "#4a90a4"; // Teal color for Education icon
const lightBeige = "#f5f0e2"; // Light beige background

export default function AreaOfIntervention({
  items = [
    {
      percent: 76.77,
      icon: (
        <GraduationCap
          size={70}
          strokeWidth={3}
          color={navy}
          stroke={navy}
          fill="none"
        />
      ),
      alt: "Education",
      side: "left",
      iconColor: navy,
    },
    {
      percent: 23.23,
      icon: (
        <Users
          size={70}
          strokeWidth={3}
          color={navy}
          stroke={navy}
          fill="none"
        />
      ),
      alt: "Community",
      side: "right",
      iconColor: navy,
    },
  ],
}) {
  return (
    <section className="ul-section-spacing ul-inner-container wow animate__fadeInUp">
      <div className="ul-section-heading-center">
        <h2 className="ul-section-title" style={{ textAlign: "center" }}>
          AREA OF INTERVENTION
        </h2>
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-2"
        style={{
          marginTop: "clamp(20px, 2.1vw, 40px)",
          gap: "clamp(16px, 2.1vw, 32px)",
        }}
      >
        {items.map((it, i) => (
          <div
            key={i}
            className="relative"
            style={{
              transition: "transform 0.4s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            {/* Card with light beige background */}
            <div
              style={{
                position: "relative",
                borderRadius: "20px",
                background: lightBeige,
                padding: "clamp(15px, 1.58vw, 30px) clamp(15px, 1.58vw, 30px)",
                boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.08)",
                transition: "all 0.4s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow =
                  "0px 8px 30px rgba(0, 0, 0, 0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow =
                  "0px 4px 20px rgba(0, 0, 0, 0.08)";
              }}
            >
              {/* Percentage block - positioned at top */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: it.side === "left" ? "flex-start" : "flex-end",
                  marginBottom: "clamp(5px, 0.53vw, 10px)",
                  paddingTop: 0,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: "clamp(4px, 0.42vw, 8px)",
                  }}
                >
                  <span
                    style={{
                      fontSize: "clamp(42px, 3.68vw, 70px)",
                      fontWeight: 900,
                      letterSpacing: "-0.04em",
                      fontFamily: "var(--font-quicksand)",
                      color: gold,
                      lineHeight: 1,
                    }}
                  >
                    {it.percent.toFixed(2)}
                  </span>
                  <span
                    style={{
                      fontSize: "clamp(28px, 2.1vw, 40px)",
                      fontWeight: 900,
                      color: gold,
                      lineHeight: 1,
                    }}
                  >
                    %
                  </span>
                </div>
                {/* Dark blue underline */}
                <div
                  style={{
                    height: "clamp(3px, 0.32vw, 5px)",
                    width: "clamp(100px, 7.37vw, 140px)",
                    borderRadius: "999px",
                    marginTop: "clamp(4px, 0.42vw, 8px)",
                    backgroundColor: navy,
                  }}
                />
              </div>
            </div>

            {/* Circular icon with light beige glow - positioned absolutely */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: it.side === "left" ? "50%" : "auto",
                right: it.side === "right" ? "50%" : "auto",
                transform:
                  it.side === "left"
                    ? "translate(-50%, -50%)"
                    : "translate(50%, -50%)",
                zIndex: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "clamp(6px, 0.63vw, 12px)",
              }}
            >
              {/* Icon circle with beige glow */}
              <div
                style={{
                  width: "clamp(120px, 8.95vw, 170px)",
                  height: "clamp(120px, 8.95vw, 170px)",
                  borderRadius: "50%",
                  background: "var(--white)",
                  boxShadow: `
                    0px 0px 0px clamp(6px, 0.63vw, 12px) ${lightBeige},
                    0px 8px 25px rgba(0, 0, 0, 0.15)
                  `,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.4s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.08)";
                  e.currentTarget.style.boxShadow = `
                    0px 0px 0px clamp(6px, 0.63vw, 12px) ${lightBeige},
                    0px 12px 35px rgba(0, 0, 0, 0.2)
                  `;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = `
                    0px 0px 0px clamp(6px, 0.63vw, 12px) ${lightBeige},
                    0px 8px 25px rgba(0, 0, 0, 0.15)
                  `;
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: it.iconColor || navy,
                  }}
                >
                  {it.icon}
                </div>
              </div>

              {/* Text label below icon */}
              <div
                style={{
                  fontSize: "clamp(13px, 0.95vw, 18px)",
                  fontWeight: 600,
                  color: navy,
                  textAlign: "center",
                }}
              >
                {it.alt}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
