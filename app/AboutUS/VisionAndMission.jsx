// components/VisionAndMission.jsx
"use client";

import Image from "next/image";

const navy = "#000000";
const gold = "#ddba3a";

export function VisionAndMission() {
  return (
    <section className="vision-mission-section ul-section-spacing ul-inner-container">
  <style jsx>{`
    .vision-mission-section {
      position: relative;
      overflow: hidden;
    }

    .vision-header {
      text-align: center;
      max-width: 900px;
      margin: 0 auto clamp(40px, 5vw, 80px);
    }

    .vision-header h2 {
      font-size: clamp(36px, 3.68vw, 70px);
      font-weight: 800;
      line-height: 1.2;
      font-family: var(--font-quicksand);
      color: var(--ul-black);
      margin-bottom: clamp(12px, 1.2vw, 22px);
      transition: color 0.3s ease;
    }

    .vision-header h2:hover {
      color: var(--ul-primary);
    }

    .vision-line {
      height: 6px;
      width: clamp(120px, 10.53vw, 200px);
      background: linear-gradient(90deg, ${gold}, #faa019);
      margin: 0 auto;
      border-radius: 999px;
    }

    .vision-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: clamp(28px, 3.5vw, 60px);
    }

    .vision-card {
      height: 100%;
      background: #ffffff;
      border-radius: 30px;
      padding: clamp(14px, 1.3vw, 22px);
      border: 1px solid rgba(221, 186, 58, 0.16);
      box-shadow: 0 22px 70px rgba(18, 18, 53, 0.09);
      transition: 0.35s ease;
    }

    .vision-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 30px 90px rgba(18, 18, 53, 0.14);
    }

    .vision-image-wrap {
      position: relative;
      width: 100%;
      height: clamp(320px, 28vw, 500px);
      border-radius: 24px;
      overflow: hidden;
    }

    .vision-image-inner {
      width: 100%;
      height: 100%;
      transition: transform 0.55s ease;
    }

    .vision-card:hover .vision-image-inner {
      transform: scale(1.05);
    }

    .vision-content {
      margin-top: clamp(20px, 2vw, 34px);
      padding: clamp(18px, 2vw, 30px);
      border-radius: 22px;
      background: rgba(255, 255, 255, 0.96);
      border-left: 5px solid ${gold};
    }

    .vision-label {
      display: inline-block;
      font-size: 13px;
      font-weight: 800;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      color: ${gold};
      margin-bottom: 10px;
      font-family: var(--font-quicksand);
    }

    .vision-title,
    .vision-text {
      font-size: clamp(20px, 1.55vw, 28px);
      line-height: 1.55;
      color: ${navy};
      font-family: var(--font-quicksand);
      font-weight: 800;
      margin: 0;
    }

    @media (max-width: 991px) {
      .vision-grid {
        grid-template-columns: 1fr;
      }

      .vision-image-wrap {
        height: auto;
        aspect-ratio: 16 / 10;
      }
    }

    @media (max-width: 767px) {
      .vision-header {
        text-align: left;
      }

      .vision-line {
        margin-left: 0;
      }

      .vision-header h2 {
        font-size: clamp(32px, 9vw, 46px);
      }

      .vision-card {
        border-radius: 22px;
      }

      .vision-image-wrap {
        border-radius: 18px;
      }

      .vision-content {
        border-radius: 18px;
        padding: 20px;
      }
    }
      `}</style>

      <div className="vision-header">
        <h2>Our Vision & Mission</h2>
        <div className="vision-line" />
      </div>

      <div className="vision-grid">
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

          <div className="vision-content">
            <span className="vision-label">Vision</span>
            <h3 className="vision-title">
              Leading Grantors for Sustainable Development
            </h3>
          </div>
        </div>

        <div className="vision-card">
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

          <div className="vision-content">
            <span className="vision-label">Mission</span>
            <p className="vision-text">
              Empowering the targeted communities through sustainable,
              distinctive institutional grants in a stimulating environment
              according to the best international practices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}