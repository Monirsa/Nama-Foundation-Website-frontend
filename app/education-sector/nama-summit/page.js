import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsers,
  faGlobe,
  faChalkboardUser,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";

export default function NAMASUMMIT() {
  return (
    <main>
      {/* Breadcrumb */}
      <section
        className="ul-breadcrumb ul-section-spacing"
        style={{
          background: "#1d4e89",
          paddingTop: "170px",
          paddingBottom: "120px",
        }}
      >
        <div className="ul-container">
          <h2
            className="ul-breadcrumb-title"
            style={{
              marginTop: "45px",
              lineHeight: "1.15",
            }}
          >
            Breaking Barriers in Global Education
          </h2>

          <ul className="ul-breadcrumb-nav" style={{ marginTop: "25px" }}>
            <li>
              <a href="/">Home</a>
            </li>

            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>

            <li>
              <a href="/education-sector">Education Sector</a>
            </li>

            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>

            <li>NAMA SUMMIT</li>
          </ul>
        </div>
      </section>

      {/* About Section */}
      <section
        className="ul-about wow animate__fadeInUp bg-white"
        style={{
          paddingTop: "120px",
          paddingBottom: "30px",
        }}
      >
        <div className="ul-container">
          <div className="row row-cols-md-2 row-cols-1 align-items-center gy-5 gx-5 ul-about-row">
            {/* Image */}
            <div className="col">
<div className="ul-about-imgs program-logo-imgs">
               <div className="img-wrapper program-logo-wrapper">
                  <img
                    src="/img/service-53.jpg"
                    alt="NAMA Summit"
                    style={{
                      borderRadius: "24px",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="col">
              <div className="ul-about-txt" style={{ paddingLeft: "25px" }}>
                <span className="ul-section-sub-title ul-section-sub-title--2">
                  Malaysia Initiative
                </span>

                <h2 className="ul-section-title">
                  Expanding Access to Quality Education
                </h2>

                <p className="ul-section-descr">
                  NAMA Summit brings together global educators, policymakers,
                  youth leaders, and changemakers to explore innovative
                  solutions for expanding access to quality education through
                  collaboration, technology, and inclusive development
                  initiatives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        className="ul-stats"
        style={{
          marginTop: "90px",
          paddingTop: "110px",
          paddingBottom: "220px",
        }}
      >
        <div className="ul-container">
          <div className="ul-stats-wrapper wow animate__fadeInUp text-center">
            <div
              className="ul-section-heading-center wow animate__fadeInUp"
              style={{ marginBottom: "70px" }}
            >
              <h2 className="ul-section-title">
                Summit Highlights
              </h2>
            </div>

            <div className="row row-cols-1 row-cols-md-4 justify-content-center gy-5">
              <div className="col d-flex justify-content-center">
                <div className="ul-stats-item">
                  <FontAwesomeIcon
                    icon={faUsers}
                    size="3x"
                    style={{ marginBottom: 10 }}
                  />

                  <span className="number">340+</span>
                  <span className="txt">Participants</span>
                </div>
              </div>

              <div className="col d-flex justify-content-center">
                <div className="ul-stats-item">
                  <FontAwesomeIcon
                    icon={faGlobe}
                    size="3x"
                    style={{ marginBottom: 10 }}
                  />

                  <span className="number">30+</span>
                  <span className="txt">Nationalities</span>
                </div>
              </div>

              <div className="col d-flex justify-content-center">
                <div className="ul-stats-item">
                  <FontAwesomeIcon
                    icon={faChalkboardUser}
                    size="3x"
                    style={{ marginBottom: 10 }}
                  />

                  <span className="number">78</span>
                  <span className="txt">Speakers</span>
                </div>
              </div>

              <div className="col d-flex justify-content-center">
                <div className="ul-stats-item">
                  <FontAwesomeIcon
                    icon={faHandshake}
                    size="3x"
                    style={{ marginBottom: 10 }}
                  />

                  <span className="number">2</span>
                  <span className="txt">Days Summit</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Space before footer/contact card */}
      <div
        style={{
          height: "140px",
          background: "#f4f4f4",
        }}
      ></div>
    </main>
  );
}