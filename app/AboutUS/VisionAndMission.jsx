// components/VisionAndMission.jsx
"use client";

import Image from "next/image";

const navy = "#121235";

export function VisionAndMission() {
  return (
    <section className="ul-section-spacing ul-inner-container">
      <style jsx>{`
        .vision-card {
          display: block;
        }

        .vision-image-wrap {
          position: relative;
          width: 100%;
          height: clamp(420px, 36.84vw, 700px);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0px 8px 30px rgba(0, 0, 0, 0.12);
          transition: all 0.35s ease;
        }

        .vision-image-inner {
          width: 100%;
          height: 100%;
          transition: transform 0.5s ease;
        }

        .vision-title,
        .vision-text {
          transition: transform 0.35s ease, color 0.35s ease;
        }

        /* IMAGE ZOOM */
        .vision-card:hover .vision-image-inner {
          transform: scale(1.08);
        }

        /* TEXT MOVE */
        .vision-card:hover .vision-title,
        .vision-card:hover .vision-text {
          transform: translateY(-4px);
        }

        /* GOLD OUTLINE ONLY AROUND IMAGE */
        .vision-card:hover .vision-image-wrap {
          box-shadow:
            0 0 0 2px #c8a45d,
            0px 10px 30px rgba(0,0,0,0.15);
        }
      `}</style>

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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="vision-card">
          <div className="vision-image-wrap">
            <div className="vision-image-inner">
              <Image
                src="/img/mission.jpg"
                alt="Leading Grantors for Sustainable Development"
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
          <h3
            className="vision-title"
            style={{
              fontSize: "clamp(18px, 1.6vw, 30px)",
              fontWeight: 700,
              color: navy,
              marginTop: "clamp(18px, 1.8vw, 30px)",
              fontFamily: "var(--font-quicksand)",
              fontStyle: "normal",
              lineHeight: 1.3,
              textAlign: "center",
            }}
          >
            Leading Grantors for Sustainable Development
          </h3>
        </div>

        <div className="vision-card flex flex-col gap-6">
          <div className="vision-image-wrap">
            <div className="vision-image-inner">
              <Image
                src="/img/whyjoin.jpg"
                alt="Community Development"
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
          <p
            className="vision-text"
            style={{
              fontSize: "clamp(18px, 1.6vw, 30px)",
              lineHeight: 1.7,
              color: navy,
              fontFamily: "var(--font-quicksand)",
              fontStyle: "normal",
              fontWeight: 700,
              textAlign: "center",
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