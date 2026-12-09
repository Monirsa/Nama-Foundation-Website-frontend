import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGraduationCap,
  faSchool,
  faUsers,
  faSeedling,
  faUserTie,
  faBuilding,
} from "@fortawesome/free-solid-svg-icons";

export default function Stats() {
  const stats = [
    {
      icon: faSchool,
      number: "112,784+",
      label: "School Students",
    },
    {
      icon: faGraduationCap,
      number: "7,257+",
      label: "University Students",
    },
    {
      icon: faUsers,
      number: "6,189+",
      label: "School Employees",
    },
    {
      icon: faSchool,
      number: "200+",
      label: "Schools",
    },
    {
      icon: faSeedling,
      number: "780+",
      label: "Community Youth Projects",
    },
    {
      icon: faUserTie,
      number: "1,228+",
      label: "NPO and Government Staff",
    },
    {
      icon: faBuilding,
      number: "200+",
      label: "NPOs - Non-Profit Organizations",
    },
  ];

  return (
    <>
      <style jsx>{`
        .stats-section,
        .stats-section::before,
        .stats-section::after,
        .stats-section .ul-stats-wrapper,
        .stats-section .ul-stats-wrapper::before,
        .stats-section .ul-stats-wrapper::after {
          background-image: none !important;
        }

        .stats-section {
          position: relative;
          overflow: hidden;
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.03) 0%,
            rgba(255, 255, 255, 0.08) 100%
          ) !important;
        }

        .stats-section .ul-stats-wrapper {
          position: relative;
          z-index: 2;
        }

        .stats-section .ul-section-title {
          transition: color 0.3s ease;
        }

        .stats-section .ul-section-title:hover {
          color: var(--ul-primary);
        }

        .stats-section .ul-banner-descr {
          max-width: 850px;
          margin: 0 auto clamp(35px, 4vw, 60px);
          color: #5f5f6b !important;
          line-height: 1.8;
        }

        .stats-card {
          height: 100%;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(8px);
          border-radius: 24px;
          padding: clamp(26px, 2.2vw, 38px) 20px;
          border: 1px solid rgba(221, 186, 58, 0.16);
          box-shadow: 0 16px 45px rgba(18, 18, 53, 0.08);
          transition: 0.35s ease;
        }

        .stats-card:hover {
          transform: translateY(-8px);
          border-color: #ddba3a;
          box-shadow: 0 26px 70px rgba(18, 18, 53, 0.13);
        }

        .stats-icon {
          color: #ddba3a;
          margin-bottom: 15px;
        }

        .stats-number {
          display: block;
          color: #121235;
          font-size: clamp(28px, 2.4vw, 44px);
          font-weight: 900;
          line-height: 1.15;
          font-family: var(--font-quicksand);
          margin-bottom: 8px;
        }

        .stats-label {
          display: block;
          color: #5f5f6b;
          font-size: clamp(14px, 0.95vw, 17px);
          font-weight: 700;
          line-height: 1.4;
        }
      `}</style>

      <div className="ul-stats ul-section-spacing stats-section">
        <div className="ul-container">
          <div className="ul-stats-wrapper wow animate__fadeInUp">
            <div className="ul-section-heading-center align-items-center wow animate__fadeInUp">
              <div className="center">
                <h2 className="ul-section-title">The Number That Counts</h2>

                <p className="ul-banner-descr">
                  NAMA Foundation is a dedicated nonprofit organization
                  established to provide support and assistance to individuals
                  and communities in need. Our mission is to offer a lifeline
                  through educational programs and community development
                  projects.
                </p>
              </div>
            </div>

            <div className="row g-4 row-cols-1 row-cols-md-4 justify-content-center">
              {stats.map((item) => (
                <div className="col" key={item.label}>
                  <div className="ul-stats-item">
                    <FontAwesomeIcon
  icon={item.icon}
  size="3x"
  style={{
    color: "#ddba3a",
    marginBottom: "10px",
  }}
/>
                    <span className="number stats-number">{item.number}</span>
                    <span className="txt stats-label">{item.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}