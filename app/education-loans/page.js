"use client";

import Link from "next/link";

const programs = [
  {
    id: "01",
    short: "Nama Fund",
    title: "NAMA FUND",
    description:
      "NAMA Fund is proposed to be established by NAMA Foundation to provide scholarships for undergraduate and postgraduate studies in its countries of focus. The fund aims to support talented students in pursuing higher education while developing their academic, professional, and leadership potential. Throughout their studies, scholarship recipients will participate in soft skills and technical skills development programs to strengthen their capabilities and prepare them to contribute positively to their communities and future careers.",    href: "/education-sector/fund",
    image: "/img/service-21.jpg",
    logo: "/img/namafund.jpg",
    reverse: false,
    external: false,
  },
  {
    id: "02",
    short: "EAI",
    title: "Education Aid International (EAI)",
    description:
      "Education Aid International (EAI) Foundation is a legally established foundation in Indonesia that supports equal access to higher education through education financing solutions without interest or margins. Through its EduQard program, EAI works with local partners to provide interest-free education loans for undergraduate and graduate students, helping remove financial barriers and create sustainable access to quality education.",
    href: "https://eaifoundation.org",
    image: "/img/eai.jpg",
    logo: "/img/eai.jpg",
    reverse: true,
    external: true,
  },
  {
    id: "03",
    short: "Globerse",
    title: "Globerse",
    description:
      "Globerse is an education and scholarship management consulting company that partners with corporations and foundations to design, manage, and scale impactful scholarship programs. It supports scholarship initiatives by designing impactful programs, managing operations, and preparing students for global opportunities through structured governance, transparent processes, and long-term talent development.",
    href: "https://globerse.com/",
    image: "/img/service-24.jpg",
    logo: "/img/globerse.jpg",
    reverse: false,
    external: true,
  },
  {
    id: "04",
    short: "TEDT",
    title: "Tanzania Education Loan Program (TEDT)",
    description:
      "Tanzania Education and Development Trust (TEDT) is a non-profit organization in Tanzania established to empower communities through education financing. TEDT provides interest-free study loans through a revolving fund model for students pursuing undergraduate, postgraduate studies, helping deserving students access higher education in a sustainable way.",
    href: "https://tedt.or.tz",
    image: "/img/Tanzania Education.jpg",
    logo: "/img/tedt1.jpg",
    reverse: true,
    external: true,
  },
  {
    id: "05",
    short: "AEDT",
    title: "Africa Education Development Trust (AEDT)",
    description:
      "Africa Education and Development Trust (AEDT), also known as Elimisha Trust, is a registered non-profit organization in Kenya focused on empowering communities through education financing. AEDT provides interest-free study loans for undergraduate, postgraduate studies through a revolving fund model designed to make education support more sustainable and accessible for future beneficiaries.",
    href: "https://www.elimishatrust.or.ke",
    image: "/img/Kenya Education.jpg",
    logo: "/img/aedt.jpeg",
    reverse: false,
    external: true,
  },
];

function ProgramLink({ item, className, children }) {
  if (item.external) {
    return (
      <a
        href={item.href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={item.href} className={className}>
      {children}
    </Link>
  );
}

export default function EducationFundsScholarshipsPage() {
  return (
    <main className="efs-page">
      <section className="ul-breadcrumb ul-section-spacing EducationSector-header">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Education Loans</h2>
          <ul className="ul-breadcrumb-nav">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>
            <li>Education Loans</li>
          </ul>
        </div>
      </section>

      <section className="efs-hero">
        <div className="ul-container">
          <div className="efs-tabs">
            {programs.map((item, index) => (
              <div key={item.id} className="efs-tab-item">
                <ProgramLink item={item} className="efs-tab">
                  <div className="efs-tab-circle">{item.id}</div>
                  <span className="efs-tab-title">{item.short}</span>
                </ProgramLink>

                {index !== programs.length - 1 && (
                  <span className="efs-tab-line" aria-hidden="true"></span>
                )}
              </div>
            ))}
          </div>

          <div className="efs-hero-content">
            <h1 className="efs-title">Education Loans & Scholarships</h1>
            <p className="efs-intro">
              Supporting access to education through loan programs,
              scholarships, and sustainable funding initiatives that empower
              students and strengthen communities.
            </p>
          </div>
        </div>
      </section>

      <section className="efs-sections">
        <div className="ul-container">
          {programs.map((item) => (
            <div
              key={item.id}
              className={`efs-row ${item.reverse ? "reverse" : ""}`}
            >
              <div className="efs-text-col">
                <div className="efs-label">
                  <span>{item.id}</span>

                  <img
                    src={item.logo}
                    alt={`${item.short} logo`}
                    className="efs-label-logo"
                  />

                  <strong>{item.short}</strong>
                </div>

                <h2 className="efs-section-title">{item.title}</h2>
                <p className="efs-description">{item.description}</p>

                <ProgramLink item={item} className="ul-btn">
                  Learn More
                </ProgramLink>
              </div>

              <div className="efs-image-col">
                <div className="efs-image-box">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="efs-image"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style jsx>{`
        .efs-page {
          background: #f8f8f8;
        }

        .efs-hero {
          padding: 20px 0 85px;
        }

        .efs-tabs {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 0;
          flex-wrap: wrap;
          margin-bottom: 70px;
        }

        .efs-tab-item {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .efs-tab {
          text-decoration: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          transition: all 0.35s ease;
          min-width: 150px;
        }

        .efs-tab-circle {
          width: 74px;
          height: 74px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 22px;
          color: #dbb237;
          background: #f4f1ea;
          transition: all 0.35s ease;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05);
          position: relative;
        }

        .efs-tab-title {
          font-size: 18px;
          font-weight: 800;
          color: #11133f;
          transition: color 0.3s ease;
          text-align: center;
          line-height: 1.2;
          display: block;
          width: 100%;
        }

        .efs-tab-line {
          width: 90px;
          height: 2px;
          background: linear-gradient(
            90deg,
            rgba(219, 178, 55, 0.2) 0%,
            rgba(219, 178, 55, 0.8) 50%,
            rgba(219, 178, 55, 0.2) 100%
          );
          margin: 0 10px;
          position: relative;
          overflow: hidden;
        }

        .efs-tab-line::after {
          content: "";
          position: absolute;
          top: 0;
          left: -40%;
          width: 40%;
          height: 100%;
          background: rgba(255, 255, 255, 0.8);
          animation: efsShine 3s linear infinite;
        }

        .efs-tab:hover {
          transform: translateY(-6px);
        }

        .efs-tab:hover .efs-tab-circle {
          background: #dbb237;
          color: #ffffff;
          box-shadow:
            0 10px 25px rgba(0, 0, 0, 0.12),
            0 0 0 5px rgba(219, 178, 55, 0.18),
            0 0 28px rgba(219, 178, 55, 0.22);
        }

        .efs-tab:hover .efs-tab-title {
          color: #dbb237;
        }

        .efs-hero-content {
          max-width: 960px;
          margin: 0 auto;
          text-align: center;
        }

        .efs-title {
          font-size: clamp(42px, 5.8vw, 84px);
          line-height: 1.05;
          font-weight: 900;
          color: #12124a;
          margin: 18px 0 20px;
          font-family: var(--font-quicksand);
        }

        .efs-intro {
          max-width: 760px;
          margin: 0 auto;
          font-size: clamp(16px, 1.1vw, 21px);
          line-height: 1.9;
          color: #6b3c31;
        }

        .efs-sections {
          padding: 10px 0 110px;
        }

        .efs-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          margin-bottom: 90px;
          background: #fff;
          border-radius: 30px;
          padding: 40px;
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.04);
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .efs-row:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 45px rgba(0, 0, 0, 0.06);
        }

        .efs-row.reverse .efs-text-col {
          order: 2;
        }

        .efs-row.reverse .efs-image-col {
          order: 1;
        }

        .efs-label {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 9px 22px 9px 10px;
          border-radius: 999px;
          font-size: 15px;
          font-weight: 700;
          color: #12124a;
          margin-bottom: 24px;
          background: rgba(219, 178, 55, 0.12);
        }

        .efs-label span {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 16px;
          color: #dbb237;
          flex-shrink: 0;
        }

        .efs-label-logo {
          width: 48px;
          height: 48px;
          object-fit: contain;
          border-radius: 50%;
          background: #ffffff;
          padding: 3px;
          flex-shrink: 0;
        }

        .efs-section-title {
          font-size: clamp(32px, 3.1vw, 58px);
          line-height: 1.08;
          font-weight: 900;
          color: #12124a;
          margin-bottom: 24px;
          font-family: var(--font-quicksand);
        }

        .efs-description {
          font-size: clamp(16px, 1.03vw, 19px);
          line-height: 1.95;
          color: #6b3c31;
          margin-bottom: 30px;
        }

        .efs-image-box {
          border-radius: 28px;
          overflow: hidden;
          background: #f0f0f0;
          min-height: 420px;
          transition: all 0.35s ease;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          position: relative;
        }

        .efs-image-box:hover {
          transform: translateY(-8px);
          box-shadow:
            0 20px 50px rgba(0, 0, 0, 0.12),
            0 0 0 2px rgba(219, 178, 55, 0.5),
            0 0 34px rgba(219, 178, 55, 0.3);
        }

        .efs-image {
          width: 100%;
          height: 420px;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }

        .efs-image-box:hover .efs-image {
          transform: scale(1.06);
        }

        @keyframes efsShine {
          0% {
            left: -40%;
          }

          100% {
            left: 120%;
          }
        }

        @media (max-width: 1199px) {
          .efs-tabs {
            gap: 26px 10px;
          }

          .efs-tab-item {
            width: calc(50% - 10px);
            flex-direction: column;
          }

          .efs-tab-line {
            display: none;
          }

          .efs-row {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .efs-row.reverse .efs-text-col,
          .efs-row.reverse .efs-image-col {
            order: initial;
          }
        }

        @media (max-width: 767px) {
          .efs-hero {
            padding: 15px 0 60px;
          }

          .efs-tabs {
            flex-direction: column;
            gap: 24px;
            margin-bottom: 40px;
          }

          .efs-tab-item {
            width: 100%;
          }

          .efs-tab-line {
            display: none;
          }

          .efs-tab {
            min-width: auto;
          }

          .efs-tab-circle {
            width: 64px;
            height: 64px;
            font-size: 19px;
          }

          .efs-tab-title {
            font-size: 17px;
          }

          .efs-row {
            padding: 24px;
            border-radius: 22px;
            margin-bottom: 50px;
          }

          .efs-label {
            gap: 10px;
            padding: 8px 18px 8px 9px;
          }

          .efs-label span,
          .efs-label-logo {
            width: 42px;
            height: 42px;
          }

          .efs-label-logo {
            padding: 3px;
          }

          .efs-image-box,
          .efs-image {
            min-height: 260px;
            height: 260px;
          }

          .efs-section-title {
            margin-bottom: 18px;
          }

          .efs-description {
            line-height: 1.8;
          }
        }
      `}</style>
    </main>
  );
}