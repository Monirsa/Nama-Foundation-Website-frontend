"use client";

import Link from "next/link";

export default function PartnershipPage() {
  return (
    <main>
      {/* Breadcrumb */}
        <section className="ul-breadcrumb ul-section-spacing BecomePartner-header">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Potential Partnership</h2>

          <ul className="ul-breadcrumb-nav">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>
            <li>Become a Partner</li>
          </ul>
        </div>
      </section>

      {/* Intro */}
      <section className="partnership-intro ul-section-spacing pt-0">
        <div className="ul-container">
          <div className="partnership-intro__content">
            <span className="partnership-badge intro-badge">
              <img
                src="/img/logo4.png"
                alt="NAMA logo"
                className="badge-logo intro-logo"
              />
            </span>

            <h2 className="partnership-title">PARTNERSHIP</h2>
            <div className="partnership-line"></div>

            <p className="partnership-intro__text">
              NAMA Foundation works with companies, governments,
              international development agencies, charitable foundations, and
              individuals, to empower the targeted communities through
              sustainable, distinctive institutional grants in a stimulating
              environment in according to the best international practices.
            </p>
          </div>
        </div>
      </section>

      {/* Offers */}
      <section className="partnership-offers ul-section-spacing pt-0">
        <div className="ul-container">
          <div className="ul-section-heading partnership-heading">
            <div className="partnership-heading-row">
              <span className="partnership-badge section-badge">
                <img
                  src="/img/logo4.png"
                  alt="NAMA logo"
                  className="badge-logo section-logo"
                />
              </span>

              <h2 className="ul-section-title partnership-section-title">
                Partnering with us offers you
              </h2>
            </div>

            <div className="partnership-line section-line"></div>
          </div>

          <div className="row gy-4 justify-content-center partnership-cards">
            {/* Benefits */}
            <div className="col-lg-4 col-md-6">
              <div className="partnership-card">
                <div className="partnership-card-icon">
                  <svg
                    className="custom-card-icon"
                    viewBox="0 0 64 64"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M14 44L26 32L34 40L50 24"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M39 24H50V35"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="partnership-card-title">BENEFITS</h3>
                <ul className="partnership-list">
                  <li>
                    NAMA Foundation to provide grants to the suitable planned
                    project(s) related to Education and 3rd sector development
                  </li>
                  <li>
                    Joint fund opportunity for the project(s) with other parties
                    (tri-party arrangement)
                  </li>
                </ul>
              </div>
            </div>

            {/* Opportunities */}
            <div className="col-lg-4 col-md-6">
              <div className="partnership-card">
                <div className="partnership-card-icon">
                  <svg
                    className="custom-card-icon"
                    viewBox="0 0 64 64"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="14"
                      y="20"
                      width="36"
                      height="26"
                      rx="4"
                      stroke="currentColor"
                      strokeWidth="3"
                    />
                    <path
                      d="M24 20V16C24 13.8 25.8 12 28 12H36C38.2 12 40 13.8 40 16V20"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M14 30H50"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <h3 className="partnership-card-title">OPPORTUNITIES</h3>
                <p className="partnership-card-text">
                  Create impact. Work with us to co-develop program(s) in line
                  with organizational priorities and values that support
                  education and 3rd sector organization locally, regionally and
                  globally.
                </p>
              </div>
            </div>

            {/* How it works */}
            <div className="col-lg-4 col-md-6">
              <div className="partnership-card">
                <div className="partnership-card-icon">
                  <svg
                    className="custom-card-icon"
                    viewBox="0 0 64 64"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="32"
                      cy="32"
                      r="8"
                      stroke="currentColor"
                      strokeWidth="3"
                    />
                    <path
                      d="M32 12V6"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M32 58V52"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12 32H6"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M58 32H52"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M46 18L50 14"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M14 50L18 46"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M18 18L14 14"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M50 50L46 46"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <h3 className="partnership-card-title">HOW IT WORKS?</h3>
                <p className="partnership-card-text">
                  Upon completing the program participants will:
                </p>
                <ul className="partnership-list">
                  <li>Name of the organization &amp; the project</li>
                  <li>Targeted beneficiaries</li>
                  <li>Costing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proposal */}
      <section className="partnership-proposal ul-section-spacing">
        <div className="ul-container">
          <div className="partnership-proposal-box">
            <div className="row align-items-center gy-4">
              <div className="col-lg-4 text-center">
                <div className="proposal-icon-wrap">
                  <div className="proposal-circle">
                    <svg
                      className="proposal-custom-icon"
                      viewBox="0 0 64 64"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="16"
                        y="12"
                        width="32"
                        height="40"
                        rx="4"
                        stroke="currentColor"
                        strokeWidth="3"
                      />
                      <path
                        d="M24 22H40"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <path
                        d="M24 30H40"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <path
                        d="M32 42V30"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <path
                        d="M27 35L32 30L37 35"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="col-lg-8">
                <div className="partnership-proposal-content">
                  <h2 className="partnership-proposal-title">
                    You also may submit the proposal here
                  </h2>

                  <p className="partnership-proposal-text">
                    For more information about how to partner with us, please
                    contact our Partnership Team at{" "}
                    <a href="mailto:info@namafoundation.org">
                      info@namafoundation.org
                    </a>{" "}
                    or{" "}
                    <a href="mailto:partnership1@namafoundation.org">
                      partnership1@namafoundation.org
                    </a>
                  </p>

                  <h3 className="partnership-proposal-footer">
                    We look forward to working with you
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .partnership-intro__content {
          max-width: 980px;
          margin: 0 auto;
          text-align: center;
        }

        .partnership-badge {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .intro-badge {
          margin-bottom: 18px;
        }

        .intro-logo {
          width: 90px;
          height: auto;
          margin-top: 20px;
          object-fit: contain;
        }

        .partnership-title {
          font-size: clamp(34px, 3vw, 58px);
          font-weight: 800;
          color: var(--ul-black);
          margin-bottom: 16px;
        }

        .partnership-line {
          width: 70px;
          height: 3px;
          background: var(--ul-primary);
          border-radius: 999px;
        }

        .partnership-intro .partnership-line {
          margin: 0 auto 26px;
        }

        .partnership-intro__text {
          max-width: 980px;
          margin: 0 auto;
          font-size: clamp(18px, 1.35vw, 28px);
          line-height: 1.8;
          color: #7a7a7a;
        }

        .partnership-heading {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          margin-bottom: 10px;
        }

        .partnership-heading-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          width: 100%;
        }

        .section-badge {
          flex-shrink: 0;
        }

        .section-logo {
          width: 45px;
          height: auto;
          margin-top: 0;
          object-fit: contain;
        }

        .partnership-section-title {
          margin: 0;
        }

        .section-line {
          margin: 14px auto 0;
        }

        .partnership-cards {
          margin-top: 20px;
        }

        .partnership-card {
          height: 100%;
          background: #fff;
          border-radius: 24px;
          padding: 36px 28px;
          text-align: center;
          position: relative;
          transition: all 0.35s ease;

          /* normal shadow */
          box-shadow: 0 10px 40px rgba(0,0,0,0.06);
        }

        /* gold glow effect */
        .partnership-card {
          height: 100%;
          background: #fff;
          border-radius: 24px;
          padding: 36px 28px;
          text-align: center;
          position: relative;
          transition: all 0.35s ease;
          box-shadow: 0 10px 40px rgba(0,0,0,0.06);
        }

        .partnership-card:hover {
          transform: translateY(-8px);
          box-shadow:
            0 20px 50px rgba(0,0,0,0.12),
            0 0 0 2px rgba(219,178,55,0.55),
            0 0 35px rgba(219,178,55,0.45);
        }

        .partnership-card-icon {
          width: 120px;
          height: 120px;
          margin: 0 auto 22px;
          border-radius: 50%;
          border: 2px solid rgba(219, 178, 55, 0.35);
          background: rgba(219, 178, 55, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--ul-primary);
        }

        .custom-card-icon {
          width: 54px;
          height: 54px;
        }

        .partnership-card-title {
          font-size: clamp(28px, 2vw, 40px);
          font-weight: 800;
          color: var(--ul-black);
          margin-bottom: 22px;
        }

        .partnership-card-text {
          font-size: clamp(16px, 1vw, 19px);
          line-height: 1.8;
          color: #7a7a7a;
          margin-bottom: 0;
        }

        .partnership-list {
          list-style: none;
          padding: 0;
          margin: 0;
          text-align: left;
        }

        .partnership-list li {
          position: relative;
          padding-left: 24px;
          margin-bottom: 16px;
          font-size: clamp(16px, 1vw, 19px);
          line-height: 1.8;
          color: #7a7a7a;
        }

        .partnership-list li:last-child {
          margin-bottom: 0;
        }

        .partnership-list li::before {
          content: "";
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--ul-primary);
          position: absolute;
          left: 0;
          top: 13px;
        }

        .partnership-proposal-box {
          background: #f5f5f5;
          border-radius: 30px;
          padding: clamp(30px, 4vw, 70px);
        }

        .proposal-icon-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .proposal-circle {
          width: 210px;
          height: 210px;
          border-radius: 50%;
          border: 4px solid var(--ul-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fff;
        }

        .proposal-custom-icon {
          width: 170px;
          height: 170px;
          color: var(--ul-primary);
        }

        .partnership-proposal-content {
          text-align: center;
        }

        .partnership-proposal-title {
          font-size: clamp(32px, 2.7vw, 56px);
          font-weight: 800;
          color: var(--ul-black);
          margin-bottom: 22px;
        }

        .partnership-proposal-text {
          font-size: clamp(18px, 1.15vw, 22px);
          line-height: 1.8;
          color: #7a7a7a;
          margin-bottom: 34px;
        }

        .partnership-proposal-text a {
          color: #7a7a7a;
          font-style: italic;
        }

        .partnership-proposal-text a:hover {
          color: var(--ul-primary);
        }

        .partnership-proposal-footer {
          font-size: clamp(24px, 1.8vw, 38px);
          font-weight: 700;
          color: var(--ul-black);
          margin-bottom: 0;
        }

        @media (max-width: 991px) {
          .partnership-card {
            padding: 30px 22px;
          }

          .proposal-circle {
            width: 170px;
            height: 170px;
          }

          .proposal-custom-icon {
            width: 70px;
            height: 70px;
          }
        }

        @media (max-width: 767px) {
          .partnership-heading-row {
            flex-direction: column;
            gap: 10px;
          }

          .section-line {
            margin-top: 12px;
          }
        }

        @media (max-width: 575px) {
          .partnership-intro__text {
            font-size: 16px;
          }

          .partnership-card-title {
            font-size: 24px;
          }

          .proposal-circle {
            width: 150px;
            height: 150px;
          }

          .proposal-custom-icon {
            width: 58px;
            height: 58px;
          }

          .partnership-proposal-title {
            font-size: 28px;
          }

          .partnership-proposal-footer {
            font-size: 24px;
          }

          .intro-logo {
            width: 74px;
            margin-top: 14px;
          }

          .section-logo {
            width: 38px;
          }
        }
      `}</style>
    </main>
  );
}