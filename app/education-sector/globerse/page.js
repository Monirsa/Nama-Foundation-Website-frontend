"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGraduationCap,
  faUsers,
  faGlobe,
  faSeedling,
  faHandshake,
  faChartLine,
  faClipboardCheck,
  faLightbulb,
  faUniversity,
  faFileLines,
} from "@fortawesome/free-solid-svg-icons";

const keyComponents = [
  {
    icon: faUniversity,
    title: "University & Scholarship Preparation",
    text: "Structured training, mentorship, test preparation, application guidance, study abroad planning, pre-departure orientation, and personalized counseling.",
  },
  {
    icon: faFileLines,
    title: "Scholarship Information Hub",
    text: "A digital and operational platform that helps students search, compare, track, and apply for local and international scholarships.",
  },
  {
    icon: faUsers,
    title: "Leadership & Youth Development",
    text: "Programs focused on mentorship, character building, community engagement, innovation projects, cultural exchange, and practical skill bootcamps.",
  },
  {
    icon: faChartLine,
    title: "Revenue & Sustainability Model",
    text: "A diversified model including training programs, placement services, alumni giving, fundraising campaigns, and certification partnerships.",
  },
];

const objectives = [
  "Provide sustainable scholarship support that develops academic, leadership, and life skills.",
  "Serve as a central hub for identifying, preparing, and placing talented youth into scholarship and university programs globally.",
  "Build a value-driven model with diversified revenue streams for long-term sustainability.",
  "Develop an active alumni network for mentorship, recruitment, fundraising, and community impact.",
];

const outcomes = [
  "Enhanced student readiness for university education and global citizenship.",
  "Increased access to local and international scholarships for deserving students.",
  "A strong, connected, and empowered alumni network.",
  "Diversified funding base for sustainable operations.",
  "Measurable community impact through empowered graduates.",
];

export default function GlobersePage() {
  return (
    <main className="globerse-page">
      <section className="ul-breadcrumb ul-section-spacing EducationSector-header">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Globerse</h2>

          <ul className="ul-breadcrumb-nav">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>
            <li>
              <Link href="/education-sector">Education Sector</Link>
            </li>
            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>
            <li>Globerse</li>
          </ul>
        </div>
      </section>

      <section className="globerse-hero ul-section-spacing">
        <div className="ul-container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-6">
              <div className="globerse-image-wrap">
                <img
                  src="/img/service-24.jpg"
                  alt="Globerse International Scholarship Centre"
                  className="globerse-main-img"
                />

                <div className="globerse-floating-card">
                  <FontAwesomeIcon icon={faGlobe} />
                  <span>International Scholarship Centre</span>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="globerse-content">
                <span className="ul-section-sub-title ul-section-sub-title--2">
                  STUDENT EMPOWERMENT
                </span>

                <h2 className="ul-section-title">
                  International Scholarship Centre
                </h2>

                <p className="ul-section-descr">
                  The International Scholarship Centre, under Globerse, is a
                  comprehensive support ecosystem designed to help talented and
                  underprivileged students access quality higher education while
                  developing their academic, professional, personal, and
                  leadership potential.
                </p>

                <p className="ul-section-descr">
                  The Centre goes beyond financial aid by preparing students for
                  university admission, scholarship applications, international
                  study, leadership development, alumni engagement, and long-term
                  community contribution.
                </p>

                <div className="globerse-highlights">
                  <div>
                    <FontAwesomeIcon icon={faGraduationCap} />
                    <span>Scholarship Access</span>
                  </div>

                  <div>
                    <FontAwesomeIcon icon={faUsers} />
                    <span>Youth Leadership</span>
                  </div>

                  <div>
                    <FontAwesomeIcon icon={faSeedling} />
                    <span>Community Impact</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="globerse-about-section">
        <div className="ul-container">
          <div className="globerse-info-card">
            <div className="globerse-info-heading">
              <span>Background & Rationale</span>
              <h3>Transforming scholarships into lifelong development</h3>
            </div>

            <div className="globerse-info-text">
              <p>
                Access to quality education is one of the most effective
                pathways to social mobility, empowerment, and national
                development. However, many scholarship initiatives focus mainly
                on financial aid and give limited attention to the holistic
                development and long-term success of students.
              </p>

              <p>
                Through the International Scholarship Centre, NAMA Foundation
                aims to transform the traditional scholarship model into a
                sustainable ecosystem that prepares students academically,
                professionally, and personally to become leaders and
                change-makers in their communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="globerse-problem ul-section-spacing">
        <div className="ul-container">
          <div className="row align-items-center gy-4">
            <div className="col-lg-5">
              <span className="ul-section-sub-title ul-section-sub-title--2">
                WHY ISC IS NEEDED
              </span>
              <h2 className="ul-section-title">
                Addressing gaps in traditional scholarship models
              </h2>
            </div>

            <div className="col-lg-7">
              <div className="globerse-problem-list">
                <div>Limited and inconsistent funding streams</div>
                <div>Narrow focus on academic funding only</div>
                <div>Weak alumni tracking and engagement</div>
                <div>Lack of readiness support for international study</div>
                <div>Limited visibility of available scholarship opportunities</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="globerse-objectives ul-section-spacing">
        <div className="ul-container">
          <div className="ul-section-heading-center text-center">
            <span className="ul-section-sub-title ul-section-sub-title--2">
              OBJECTIVES
            </span>
            <h2 className="ul-section-title">
              Building capacity, character, and opportunity
            </h2>
          </div>

          <div className="row gy-4">
            {objectives.map((item, index) => (
              <div className="col-lg-6" key={index}>
                <div className="globerse-objective-card">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="globerse-components ul-section-spacing">
        <div className="ul-container">
          <div className="ul-section-heading-center text-center">
            <span className="ul-section-sub-title ul-section-sub-title--2">
              KEY COMPONENTS
            </span>
            <h2 className="ul-section-title text-white">
              A complete student support ecosystem
            </h2>
          </div>

          <div className="row gy-4">
            {keyComponents.map((item, index) => (
              <div className="col-lg-6" key={index}>
                <div className="globerse-component-card">
                  <div className="globerse-component-icon">
                    <FontAwesomeIcon icon={item.icon} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="globerse-services ul-section-spacing">
        <div className="ul-container">
          <div className="row gy-4">
            <div className="col-lg-4">
              <div className="globerse-service-card">
                <FontAwesomeIcon icon={faClipboardCheck} />
                <h4>Application Support</h4>
                <p>
                  Students receive guidance on eligibility, documents,
                  deadlines, personal statements, interviews, and application
                  tracking.
                </p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="globerse-service-card">
                <FontAwesomeIcon icon={faLightbulb} />
                <h4>Mentorship & Grooming</h4>
                <p>
                  The Centre supports students through coaching, leadership
                  training, life skills, emotional intelligence, and ethical
                  development.
                </p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="globerse-service-card">
                <FontAwesomeIcon icon={faHandshake} />
                <h4>Partnerships</h4>
                <p>
                  ISC collaborates with universities, embassies, consultants,
                  institutions, funders, and civil society partners to expand
                  opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="globerse-outcomes ul-section-spacing">
        <div className="ul-container">
          <div className="globerse-outcomes-box">
            <div>
              <span className="ul-section-sub-title ul-section-sub-title--2">
                EXPECTED OUTCOMES
              </span>
              <h2 className="ul-section-title">
                Creating graduates who become leaders
              </h2>
            </div>

            <div className="globerse-outcomes-list">
              {outcomes.map((item, index) => (
                <div key={index}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="globerse-governance ul-section-spacing">
        <div className="ul-container">
          <div className="row gy-4">
            <div className="col-lg-4">
              <div className="globerse-governance-card">
                <h4>Governance</h4>
                <p>
                  ISC will be guided by a Board of Trustees responsible for
                  strategic direction, operations, financial sustainability, and
                  institutional accountability.
                </p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="globerse-governance-card">
                <h4>Advisory Committees</h4>
                <p>
                  Expert committees may support program development,
                  fundraising, alumni relations, and other specialized areas.
                </p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="globerse-governance-card">
                <h4>Monitoring & Evaluation</h4>
                <p>
                  Progress will be tracked through student placements,
                  graduation rates, alumni giving, revenue generation, and
                  community projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .globerse-page {
          background: #f8f8f8;
        }

        .globerse-hero {
          background: #ffffff;
          position: relative;
          overflow: hidden;
        }

        .globerse-image-wrap {
          position: relative;
          border-radius: 32px;
          overflow: hidden;
          box-shadow: 0 18px 45px rgba(0, 0, 0, 0.1);
        }

        .globerse-main-img {
          width: 100%;
          height: 540px;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }

        .globerse-image-wrap:hover .globerse-main-img {
          transform: scale(1.06);
        }

        .globerse-floating-card {
          position: absolute;
          left: 28px;
          bottom: 28px;
          background: #ffffff;
          color: #12124a;
          padding: 16px 22px;
          border-radius: 18px;
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-weight: 800;
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.16);
          max-width: calc(100% - 56px);
        }

        .globerse-floating-card svg {
          color: #dbb237;
          font-size: 24px;
          flex-shrink: 0;
        }

        .globerse-content {
          padding-left: 30px;
        }

        .globerse-content .ul-section-title {
          color: #12124a;
          margin-bottom: 24px;
        }

        .globerse-content .ul-section-descr {
          color: #5f4037;
          line-height: 1.9;
          margin-bottom: 18px;
        }

        .globerse-highlights {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 28px;
        }

        .globerse-highlights div {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 12px 18px;
          border-radius: 999px;
          background: rgba(219, 178, 55, 0.12);
          color: #12124a;
          font-weight: 800;
        }

        .globerse-highlights svg {
          color: #dbb237;
        }

        .globerse-about-section {
          padding: 90px 0;
          background: #f8f8f8;
        }

        .globerse-info-card {
          background: #ffffff;
          border-radius: 32px;
          padding: 48px;
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 45px;
          align-items: center;
          box-shadow: 0 16px 45px rgba(0, 0, 0, 0.05);
          border: 1px solid rgba(219, 178, 55, 0.18);
        }

        .globerse-info-heading span {
          display: inline-block;
          color: #dbb237;
          font-weight: 900;
          margin-bottom: 14px;
          text-transform: uppercase;
          letter-spacing: 0.8px;
        }

        .globerse-info-heading h3 {
          font-size: clamp(30px, 3vw, 52px);
          line-height: 1.12;
          font-weight: 900;
          color: #12124a;
          font-family: var(--font-quicksand);
          margin: 0;
        }

        .globerse-info-text p {
          font-size: 18px;
          line-height: 1.9;
          color: #5f4037;
          margin-bottom: 18px;
        }

        .globerse-info-text p:last-child {
          margin-bottom: 0;
        }

        .globerse-problem {
          background: #ffffff;
        }

        .globerse-problem .ul-section-title {
          color: #12124a;
        }

        .globerse-problem-list {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }

        .globerse-problem-list div {
          background: #f8f8f8;
          border-radius: 18px;
          padding: 22px;
          color: #12124a;
          font-weight: 800;
          border: 1px solid rgba(219, 178, 55, 0.18);
          position: relative;
          overflow: hidden;
        }

        .globerse-problem-list div::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          width: 5px;
          height: 100%;
          background: #dbb237;
        }

        .globerse-objectives {
          background: #f8f8f8;
        }

        .globerse-objectives .ul-section-title {
          color: #12124a;
        }

        .globerse-objective-card {
          height: 100%;
          background: #ffffff;
          border-radius: 26px;
          padding: 30px;
          display: flex;
          gap: 20px;
          align-items: flex-start;
          border: 1px solid rgba(219, 178, 55, 0.16);
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.04);
          transition: all 0.35s ease;
        }

        .globerse-objective-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 45px rgba(0, 0, 0, 0.07);
          border-color: rgba(219, 178, 55, 0.45);
        }

        .globerse-objective-card span {
          width: 54px;
          height: 54px;
          border-radius: 50%;
          background: rgba(219, 178, 55, 0.14);
          color: #dbb237;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 900;
          flex-shrink: 0;
        }

        .globerse-objective-card p {
          color: #5f4037;
          line-height: 1.8;
          margin: 0;
          font-weight: 600;
        }

        .globerse-components {
          background: #12124a;
          position: relative;
          overflow: hidden;
        }

        .globerse-components::before {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(
              circle at 15% 20%,
              rgba(219, 178, 55, 0.22),
              transparent 28%
            ),
            radial-gradient(
              circle at 85% 75%,
              rgba(219, 178, 55, 0.16),
              transparent 30%
            );
          pointer-events: none;
        }

        .globerse-components .ul-container {
          position: relative;
          z-index: 1;
        }

        .globerse-component-card {
          height: 100%;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.13);
          border-radius: 28px;
          padding: 34px;
          transition: all 0.35s ease;
        }

        .globerse-component-card:hover {
          transform: translateY(-6px);
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(219, 178, 55, 0.55);
        }

        .globerse-component-icon {
          width: 68px;
          height: 68px;
          border-radius: 50%;
          background: #dbb237;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          margin-bottom: 22px;
        }

        .globerse-component-card h3 {
          color: #ffffff;
          font-size: 26px;
          font-weight: 900;
          font-family: var(--font-quicksand);
          margin-bottom: 15px;
        }

        .globerse-component-card p {
          color: rgba(255, 255, 255, 0.82);
          line-height: 1.8;
          margin: 0;
        }

        .globerse-services {
          background: #ffffff;
        }

        .globerse-service-card {
          height: 100%;
          padding: 34px;
          border-radius: 28px;
          background: #f8f8f8;
          border: 1px solid rgba(219, 178, 55, 0.16);
          transition: all 0.35s ease;
        }

        .globerse-service-card:hover {
          transform: translateY(-6px);
          background: #ffffff;
          box-shadow: 0 18px 45px rgba(0, 0, 0, 0.07);
          border-color: rgba(219, 178, 55, 0.45);
        }

        .globerse-service-card svg {
          font-size: 42px;
          color: #dbb237;
          margin-bottom: 22px;
        }

        .globerse-service-card h4 {
          font-size: 25px;
          font-weight: 900;
          color: #12124a;
          margin-bottom: 14px;
          font-family: var(--font-quicksand);
        }

        .globerse-service-card p {
          color: #5f4037;
          line-height: 1.8;
          margin: 0;
        }

        .globerse-outcomes {
          background: #f8f8f8;
        }

        .globerse-outcomes-box {
          background: #ffffff;
          border-radius: 32px;
          padding: 48px;
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 45px;
          box-shadow: 0 16px 45px rgba(0, 0, 0, 0.05);
          border: 1px solid rgba(219, 178, 55, 0.18);
        }

        .globerse-outcomes-box .ul-section-title {
          color: #12124a;
        }

        .globerse-outcomes-list {
          display: grid;
          gap: 16px;
        }

        .globerse-outcomes-list div {
          display: flex;
          gap: 16px;
          align-items: flex-start;
          padding-bottom: 16px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
        }

        .globerse-outcomes-list div:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .globerse-outcomes-list span {
          color: #dbb237;
          font-weight: 900;
          flex-shrink: 0;
        }

        .globerse-outcomes-list p {
          color: #5f4037;
          line-height: 1.7;
          margin: 0;
          font-weight: 600;
        }

        .globerse-governance {
          background: #ffffff;
        }

        .globerse-governance-card {
          height: 100%;
          padding: 34px;
          border-radius: 28px;
          background: #12124a;
          color: #ffffff;
          position: relative;
          overflow: hidden;
        }

        .globerse-governance-card::before {
          content: "";
          position: absolute;
          right: -40px;
          top: -40px;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: rgba(219, 178, 55, 0.18);
        }

        .globerse-governance-card h4 {
          color: #ffffff;
          font-size: 25px;
          font-weight: 900;
          font-family: var(--font-quicksand);
          margin-bottom: 14px;
          position: relative;
          z-index: 1;
        }

        .globerse-governance-card p {
          color: rgba(255, 255, 255, 0.82);
          line-height: 1.8;
          margin: 0;
          position: relative;
          z-index: 1;
        }

        @media (max-width: 991px) {
          .globerse-content {
            padding-left: 0;
          }

          .globerse-info-card,
          .globerse-outcomes-box {
            grid-template-columns: 1fr;
            padding: 34px;
          }

          .globerse-main-img {
            height: 430px;
          }

          .globerse-problem-list {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 767px) {
          .globerse-main-img {
            height: 300px;
          }

          .globerse-floating-card {
            left: 18px;
            bottom: 18px;
            padding: 13px 16px;
            font-size: 14px;
          }

          .globerse-about-section {
            padding: 60px 0;
          }

          .globerse-info-card,
          .globerse-outcomes-box {
            padding: 24px;
            border-radius: 24px;
          }

          .globerse-info-text p {
            font-size: 16px;
          }

          .globerse-objective-card {
            flex-direction: column;
          }
        }
      `}</style>
    </main>
  );
}