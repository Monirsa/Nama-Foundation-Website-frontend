"use client";

import Link from "next/link";

const programs = [
  {
    id: "01",
    short: "AEDT",
    title: "Africa Education Development Trust (AEDT)",
    description:
      "The increasing trend in university enrollment translates to increased demand for educational financing. The role of private sector organizations in financing education, particularly higher education, is quite critical. Africa Education Development Trust (AEDT) is one such entity bridging the gap in educational financing in Africa.",
  href: "/education-sector/AEDT",
    image: "/img/Kenya Education.jpg",
    reverse: false,
  },
  {
    id: "02",
    short: "TEDT",
    title: "Tanzania Education Loan Program (TEDT)",
    description:
      "The increasing trend in university enrollment translates to increased demand for educational financing. The role of private sector organizations in financing education, particularly higher education, is quite critical. Tanzania Education Development Trust (TEDT) is one such entity bridging the gap in educational financing in Tanzania.",
    href: "/education-sector/TEDT",
    image: "/img/Tanzania Education.jpg",
    reverse: true,
  },
  {
    id: "03",
    short: "Scholarships",
    title: "Education Scholarships",
    description:
      "This educational scholarship has been given through NAMA Foundation partners and this educational scholarship is expected to continue until all the 1,157 existing recipients have completed their studies.",
    href: "/education-sector",
    image: "/img/Education Scholarships.jpg",
    reverse: false,
  },
  {
    id: "04",
    short: "Nama Fund",
    title: "NAMA FUND",
    description:
      "NAMA Fund is proposed to be established in order for NAMA Foundation to cater scholarships for bachelor and graduate studies in the countries of focus. There will be three categories of scholarship: Wathon scholarship, Premier scholarship and Elite scholarship. Wathon scholarship will be for bachelor degree studies at the top ten best local universities, Premier scholarship will also be for bachelor degree studies but at the top ten best universities in Malaysia, and Elite scholarship will be provided for postgraduate studies at the top ten international universities according to the field of study. Throughout the study period, scholarship recipients will undergo soft skill and technical skill training to further build their capacity in order for them to serve their communities later.",
    href: "/education-sector/fund",
    image: "/img/service-21.jpg",
    reverse: true,
  },
];

export default function EducationFundsScholarshipsPage() {
  return (
    <main className="efs-page">
        <section className="ul-breadcrumb ul-section-spacing EducationSector-header">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Education Funds</h2>
          <ul className="ul-breadcrumb-nav">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>
            <li>Education Funds</li>
          </ul>
        </div>
      </section>

      <section className="efs-hero">
        <div className="ul-container">
          <div className="efs-tabs">
            {programs.map((item, index) => (
              <div key={item.id} className="efs-tab-item">
                <Link href={item.href} className="efs-tab">
                  <div className="efs-tab-circle">{item.id}</div>
                  <span className="efs-tab-title">{item.short}</span>
                </Link>

                {index !== programs.length - 1 && (
                  <span className="efs-tab-line" aria-hidden="true"></span>
                )}
              </div>
            ))}
          </div>

          <div className="efs-hero-content">
            <h1 className="efs-title">Education Funds & Scholarships</h1>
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
                  {item.short}
                </div>

                <h2 className="efs-section-title">{item.title}</h2>
                <p className="efs-description">{item.description}</p>

                <Link href={item.href} className="ul-btn">
                  Learn More
                </Link>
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
          display:block;
          width:100%;  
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
          transition: transform 0.3s ease, box-shadow 0.3s ease;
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
          gap: 10px;
          padding: 10px 18px;
          border-radius: 999px;
          font-size: 15px;
          font-weight: 700;
          color: #12124a;
          margin-bottom: 24px;
          background: rgba(219, 178, 55, 0.12);
        }

        .efs-label span {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          color: #dbb237;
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