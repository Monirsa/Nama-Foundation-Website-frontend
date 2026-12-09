"use client";

export default function NamaIndexPage() {
  const features = [
    {
      icon: "flaticon-box",
      title: "Comprehensive Domains",
      text: "The application covers domains including School Life, Learning Success, and Culture & Values with detailed dimensions.",
    },
    {
      icon: "flaticon-star",
      title: "Four Levels of Performance",
      text: "Performance is measured using four levels: Limited, Developing, Achieved, and Exemplary.",
    },
    {
      icon: "flaticon-comment",
      title: "Automated Reports",
      text: "Schools receive automated reports showing performance insights and progress tracking.",
    },
    {
      icon: "flaticon-menu",
      title: "Easy-to-Use Interface",
      text: "A user-friendly interface allows staff members to navigate the system easily.",
    },
    {
      icon: "flaticon-check-mark",
      title: "Secure Platform",
      text: "The system ensures confidentiality and integrity of school assessment data.",
    },
  ];

  return (
    <main>
      <style jsx>{`
        .nama-index-page {
          background: linear-gradient(180deg, #ffffff 0%, #fafafa 100%);
        }

        .nama-about {
          position: relative;
          overflow: hidden;
          padding: clamp(60px, 6vw, 100px) 0;
        }

        .nama-about-card {
          max-width: 1050px;
          margin: 0 auto;
          text-align: center;
          background: #ffffff;
          border-radius: 32px;
          padding: clamp(35px, 4vw, 70px);
          border: 1px solid rgba(221, 186, 58, 0.18);
          box-shadow: 0 24px 80px rgba(18, 18, 53, 0.08);
        }

        .nama-logo-wrap {
          width: clamp(120px, 10vw, 170px);
          height: clamp(120px, 10vw, 170px);
          margin: 0 auto clamp(24px, 2.5vw, 40px);
          border-radius: 28px;
          background: rgba(221, 186, 58, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .nama-logo-wrap img {
          width: 80%;
          height: 80%;
          object-fit: contain;
        }

        .nama-title,
        .features-title,
        .cta-card h2 {
          transition: color 0.3s ease;
        }

        .nama-title:hover,
        .features-title:hover {
          color: var(--ul-primary);
        }

        .nama-title {
          font-size: clamp(34px, 3vw, 56px);
          line-height: 1.2;
          font-weight: 900;
          color: var(--ul-black);
          margin-bottom: clamp(18px, 1.8vw, 28px);
          font-family: var(--font-quicksand);
        }

        .nama-line {
          width: clamp(110px, 9vw, 170px);
          height: 6px;
          background: linear-gradient(90deg, #ddba3a, #faa019);
          border-radius: 999px;
          margin: 0 auto clamp(24px, 2.5vw, 38px);
        }

        .nama-descr {
          max-width: 900px;
          margin: 0 auto;
          font-size: clamp(16px, 1vw, 18px);
          line-height: 1.9;
          color: #5f5f6b;
        }

        .features-section {
          padding: clamp(50px, 5vw, 90px) 0;
        }

        .features-title {
          text-align: center;
          font-size: clamp(34px, 3vw, 56px);
          font-weight: 900;
          color: var(--ul-black);
          margin-bottom: clamp(35px, 4vw, 65px);
          font-family: var(--font-quicksand);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: clamp(20px, 2vw, 32px);
        }

        .feature-card {
          background: #ffffff;
          border-radius: 26px;
          padding: clamp(28px, 2.5vw, 42px) clamp(20px, 2vw, 30px);
          min-height: 260px;
          text-align: center;
          border: 1px solid rgba(221, 186, 58, 0.16);
          box-shadow: 0 18px 55px rgba(18, 18, 53, 0.07);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          transition: 0.35s ease;
        }

        .feature-card:hover {
          transform: translateY(-8px);
          border-color: #ddba3a;
          box-shadow: 0 28px 80px rgba(18, 18, 53, 0.13);
        }

        .feature-icon {
          width: 78px;
          height: 78px;
          border-radius: 24px;
          background: rgba(221, 186, 58, 0.14);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 22px;
          color: #121235;
          transition: 0.35s ease;
        }

        .feature-icon i {
          font-size: 38px;
          line-height: 1;
        }

        .feature-card:hover .feature-icon {
          background: #ddba3a;
          color: #ffffff;
          transform: scale(1.06);
        }

        .feature-card h4 {
          font-size: clamp(20px, 1.25vw, 24px);
          font-weight: 900;
          color: var(--ul-black);
          margin-bottom: 14px;
          font-family: var(--font-quicksand);
        }

        .feature-card p {
          font-size: 15.5px;
          line-height: 1.75;
          color: #5f5f6b;
          margin: 0;
        }

        .cta-section {
          padding: clamp(55px, 6vw, 100px) 0;
        }

        .cta-card {
          position: relative;
          overflow: hidden;
          max-width: 1000px;
          margin: 0 auto;
          text-align: center;
          color: #ffffff;
          background: linear-gradient(
            135deg,
            #2b2b2b 0%,
            #34301f 55%,
            #3a3320 100%
          );
          padding: clamp(45px, 5vw, 80px) clamp(25px, 4vw, 70px);
          border-radius: 32px;
          box-shadow: 0 30px 90px rgba(43, 43, 43, 0.22);
        }

        .cta-card::before {
          content: "";
          position: absolute;
          width: 280px;
          height: 280px;
          border-radius: 50%;
          background: rgba(221, 186, 58, 0.12);
          top: -120px;
          right: -100px;
        }

        .cta-card::after {
          content: "";
          position: absolute;
          width: 220px;
          height: 220px;
          border-radius: 50%;
          border: 2px solid rgba(221, 186, 58, 0.25);
          bottom: -100px;
          left: -80px;
        }

        .cta-content {
          position: relative;
          z-index: 2;
        }

        .cta-line {
          width: 90px;
          height: 6px;
          background: linear-gradient(90deg, #ddba3a, #faa019);
          margin: 0 auto 24px;
          border-radius: 999px;
        }

        .cta-card h2 {
          font-size: clamp(34px, 3vw, 56px);
          font-weight: 900;
          margin-bottom: 14px;
          font-family: var(--font-quicksand);
          color: #ffffff;
        }

        .cta-card h2:hover {
          color: #ddba3a;
        }

        .cta-card p {
          font-size: clamp(16px, 1.05vw, 19px);
          opacity: 0.9;
          margin-bottom: 32px;
        }

        .cta-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 16px 38px;
          border-radius: 999px;
          background: #ddba3a;
          color: #121235;
          font-size: 17px;
          font-weight: 900;
          text-decoration: none;
          transition: 0.3s ease;
          box-shadow: 0 14px 35px rgba(221, 186, 58, 0.25);
        }

        .cta-button:hover {
          background: #ffffff;
          color: #121235;
          transform: translateY(-3px);
        }

        @media (max-width: 991px) {
          .features-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 767px) {
          .features-grid {
            grid-template-columns: 1fr;
          }

          .nama-about-card,
          .cta-card {
            border-radius: 24px;
          }
        }
      `}</style>

      <div className="nama-index-page">
        <section className="ul-breadcrumb ul-section-spacing nama-index-header">
          <div className="ul-container">
            <h2 className="ul-breadcrumb-title">NAMA Index</h2>

            <ul className="ul-breadcrumb-nav">
              <li>
                <a href="/">Home</a>
              </li>

              <li>
                <span className="separator">
                  <i className="flaticon-right"></i>
                </span>
              </li>

              <li>NAMA Index</li>
            </ul>
          </div>
        </section>

        <section className="nama-about">
          <div className="ul-container">
            <div className="nama-about-card">
              <div className="nama-logo-wrap">
                <img src="/img/logo4.png" alt="NAMA Logo" />
              </div>

              <h2 className="nama-title">
                About the Index Assessment Application
              </h2>

              <div className="nama-line" />

              <p className="nama-descr">
                The Index Assessment application is a comprehensive platform
                that allows schools to conduct self-assessments and generate
                reports based on the NAMA Index System. This system is built on
                NAMA&apos;s Theory of Change, a set of intended outcomes that
                define our mission to improve education.
              </p>
            </div>
          </div>
        </section>

        <section className="features-section">
          <div className="ul-container">
            <h2 className="features-title">Key Features and Functionalities</h2>

            <div className="features-grid">
              {features.map((feature) => (
                <div className="feature-card" key={feature.title}>
                  <div className="feature-icon">
                    <i className={feature.icon}></i>
                  </div>

                  <h4>{feature.title}</h4>
                  <p>{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="ul-container">
            <div className="cta-card">
              <div className="cta-content">
                <div className="cta-line" />

                <h2>Start Your Assessment Today</h2>

                <p>Discover how it works and begin your NAMA Index journey.</p>

                <a
                  href="https://index.namafoundation.org/accounts/signup?_gl=1*1w957ft*_ga*MjEwMzM4MTI5LjE3NzI0NDk4MzI.*_ga_Y7BXPMX6W1*czE3NzMyNzU4NzgkbzE4JGcxJHQxNzczMjc2MzE4JGo2MCRsMCRoMA.."
                  className="cta-button"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Register Now
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}