// components/StrategicGoals.jsx
"use client";

import {
  Settings,
  UserPlus,
  PieChart,
  TrendingUp,
  ThumbsUp,
  MessageSquare,
  Users,
} from "lucide-react";

const navy = "#121235";
const gold = "#ddba3a";

const goals = [
  { title: "Maximizing the Impact of Grants", Icon: Settings },
  { title: "Building Effective Partnerships", Icon: UserPlus },
  { title: "Empowerment of Benefiting Entities", Icon: PieChart },
  { title: "Excellence in Grants", Icon: TrendingUp },
  { title: "Excellence in Institutional Work", Icon: ThumbsUp },
  { title: "Effective Contribution to Human Development", Icon: MessageSquare },
  { title: "Identify the Needs of the Community", Icon: Users },
];

export default function StrategicGoals() {
  return (
    <section className="sg-section ul-section-spacing ul-inner-container">
      <style jsx>{`
        .sg-section {
          position: relative;
          overflow: hidden;
          background: linear-gradient(180deg, #ffffff 0%, #fafafa 100%);
        }

        .sg-layout {
          display: grid;
          grid-template-columns: 0.9fr 1.4fr;
          gap: clamp(35px, 5vw, 90px);
          align-items: center;
        }

        .sg-intro {
          background: rgba(255, 255, 255, 0.96);
          padding: clamp(28px, 3vw, 50px);
          border-radius: 28px;
          border-left: 6px solid ${gold};
          box-shadow: 0 22px 70px rgba(18, 18, 53, 0.09);
        }

        .sg-title {
          font-family: var(--font-quicksand);
          font-size: clamp(42px, 4vw, 76px);
          font-weight: 900;
          line-height: 1.12;
          margin-bottom: clamp(20px, 2vw, 32px);
        }

        .sg-title span {
          display: block;
        }

        .sg-dark {
          color: var(--ul-black);
        }

        .sg-gold {
          color: var(--ul-primary);
        }

        .sg-line {
          width: clamp(110px, 9vw, 170px);
          height: 6px;
          background: linear-gradient(90deg, ${gold}, #faa019);
          border-radius: 999px;
          margin-bottom: clamp(22px, 2vw, 32px);
        }

        .sg-text {
          margin: 0;
          color: #5f5f6b;
          font-size: clamp(15px, 0.95vw, 17px);
          line-height: 1.9;
        }

        .sg-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: clamp(18px, 1.8vw, 28px);
        }

        .sg-card {
          min-height: 190px;
          background: #ffffff;
          border-radius: 24px;
          padding: clamp(24px, 2vw, 34px) clamp(16px, 1.5vw, 24px);
          text-align: center;
          border: 1px solid rgba(221, 186, 58, 0.16);
          box-shadow: 0 16px 45px rgba(18, 18, 53, 0.07);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 18px;
          transition: 0.35s ease;
        }

        .sg-card:hover {
          transform: translateY(-8px);
          border-color: ${gold};
          box-shadow: 0 26px 70px rgba(18, 18, 53, 0.13);
        }

        .sg-icon {
          width: 76px;
          height: 76px;
          border-radius: 22px;
          background: rgba(221, 186, 58, 0.13);
          display: flex;
          align-items: center;
          justify-content: center;
          color: ${navy};
          transition: 0.35s ease;
        }

        .sg-card:hover .sg-icon {
          background: ${gold};
          transform: scale(1.06);
          color: #ffffff;
        }

        .sg-card-title {
          color: var(--ul-black);
          font-size: clamp(14px, 0.95vw, 17px);
          line-height: 1.55;
          font-weight: 800;
          font-family: var(--font-quicksand);
          margin: 0;
        }

        @media (max-width: 1199px) {
          .sg-layout {
            grid-template-columns: 1fr;
          }

          .sg-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 767px) {
          .sg-intro {
            border-radius: 22px;
            padding: 24px;
          }

          .sg-title {
            font-size: clamp(34px, 10vw, 48px);
          }

          .sg-grid {
            grid-template-columns: 1fr;
          }

          .sg-card {
            min-height: auto;
            border-radius: 20px;
          }
        }
      `}</style>

      <div className="sg-layout">
        <div className="sg-intro">
          <h2 className="sg-title">
            <span className="sg-dark">NAMA</span>
            <span className="sg-dark">FOUNDATION</span>
            <span className="sg-gold">STRATEGIC</span>
            <span className="sg-gold">GOALS</span>
          </h2>

          <div className="sg-line" />

          <p className="sg-text">
            The strategic goals provide a structured process that defines NAMA
            Foundation&apos;s success. These goals guide the operational and
            programmatic steps to get there, coordinate resources, and align
            teams to meet targets within a specific timeline.
          </p>
        </div>

        <div className="sg-grid">
          {goals.map(({ title, Icon }) => (
            <div className="sg-card" key={title}>
              <div className="sg-icon">
                <Icon size={42} strokeWidth={2.7} />
              </div>

              <p className="sg-card-title">{title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}