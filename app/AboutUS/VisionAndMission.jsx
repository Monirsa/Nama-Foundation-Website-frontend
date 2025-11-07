// components/VisionAndMission.jsx
"use client";

import Image from "next/image";

const navy = "#121235";

export function VisionAndMission() {
  return (
    <section className="ul-section-spacing ul-inner-container">
      {/* Centered Heading */}
      <div className="text-center mb-12 lg:mb-16">
        <h2
          className="ul-section-title"
          style={{
            fontSize: "clamp(36px, 3.68vw, 70px)",
            fontWeight: 900,
            lineHeight: 1.2,
            fontFamily: "var(--font-quicksand)",
            color: navy,
            marginBottom: "clamp(20px, 2.1vw, 40px)",
          }}
        >
          OUR VISION & MISSION
        </h2>
        <div
          style={{
            height: "clamp(4px, 0.42vw, 6px)",
            width: "clamp(120px, 10.53vw, 200px)",
            backgroundColor: navy,
            margin: "0 auto",
            borderRadius: "999px",
          }}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left Column - Photo */}
        <div>
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "clamp(350px, 36.84vw, 700px)",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0px 8px 30px rgba(0, 0, 0, 0.12)",
            }}
          >
            <Image
              src="/img/mission-img.jpg"
              alt="Leading Grantors for Sustainable Development"
              fill
              style={{
                objectFit: "cover",
              }}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <h3
            style={{
              fontSize: "clamp(20px, 2.1vw, 40px)",
              fontWeight: 700,
              color: navy,
              marginTop: "clamp(20px, 2.1vw, 40px)",
              fontFamily: "var(--font-quicksand)",
              fontStyle: "normal",
            }}
          >
            Leading Grantors for Sustainable Development
          </h3>
        </div>

        {/* Right Column - Photo and Text */}
        <div className="flex flex-col gap-6">
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "clamp(400px, 42.11vw, 800px)",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0px 8px 30px rgba(0, 0, 0, 0.12)",
            }}
          >
            <Image
              src="/img/why-join.jpg"
              alt="Community Development"
              fill
              style={{
                objectFit: "cover",
              }}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <p
            style={{
              fontSize: "clamp(20px, 2.1vw, 40px)",
              lineHeight: 1.8,
              color: navy,
              fontFamily: "var(--font-quicksand)",
              fontStyle: "normal",
              fontWeight: 700,
            }}
          >
            Empowering the targeted communities through sustainable, distinctive
            institutional grants in a stimulating environment in according to
            the best international practices.
          </p>
        </div>
      </div>
    </section>
  );
}
