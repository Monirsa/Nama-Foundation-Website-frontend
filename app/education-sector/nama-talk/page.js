import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap } from "@fortawesome/free-solid-svg-icons";
import { faSchool } from "@fortawesome/free-solid-svg-icons";
import { faUsers } from "@fortawesome/free-solid-svg-icons";
import { faSeedling } from "@fortawesome/free-solid-svg-icons";
import { faHandshake } from "@fortawesome/free-solid-svg-icons";

export default function NAMATALK() {
  return (
    <main>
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
            Think ahead lifting up communities{" "}
          </h2>
          <ul class="ul-breadcrumb-nav">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <span class="separator">
                <i class="flaticon-right"></i>
              </span>
            </li>
            <li>
              <a href="/education-sector">Education Sector</a>
            </li>
            <li>
              <span class="separator">
                <i class="flaticon-right"></i>
              </span>
            </li>
            <li>NAMA TALK</li>
          </ul>
        </div>
      </section>
      <section className="ul-about ul-section-spacing wow animate__fadeInUp  bg-white">
        <div className="ul-container">
          <div className="row row-cols-md-2 row-cols-1 align-items-center gy-4 ul-about-row">
            <div className="col">
<div className="ul-about-imgs program-logo-imgs">
               <div className="img-wrapper program-logo-wrapper">
                  <img
                    src="/img/service-51.jpg"
                    alt="Image"
                  />
                </div>
                <div className="ul-about-imgs-vectors">
                  {/* <img
                    src="/img/about-img-vector-1.svg"
                    alt="Image"
                    className="vector-1"
                  /> */}
                  {/* <img
                    src="/img/about-img-vector-2.svg"
                    alt="Image"
                    className="vector-2"
                  /> */}
                </div>
              </div>
            </div>

            {/* <!-- txt --> */}
            <div className="col">
              <div className="ul-about-txt">
                <span className="ul-section-sub-title ul-section-sub-title--2">
                  Malaysia Initiative{" "}
                </span>
                <h2 className="ul-section-title">
                  Think ahead lifting up communities{" "}
                </h2>
                <p className="ul-section-descr ">
                  The NAMA Foundation has created a significant platform that
                  provides opportunity for its supporting partners to
                  disseminate and share ideas on various topics. Thus, NAMA Talk
                  was organized in which NGOs, CSOs, CBOs, SEs as well as
                  government entities are invited as speakers to share their
                  expertise and experiences. Each of them will be given a day or
                  half a day session to share knowledge and experience with
                  respective participants. To ensure smooth and rewarding
                  session, speakers are encouraged to engage the audience.
                </p>

                {/* <div className="ul-about-bottom">
                  <a href="about.html" className="ul-btn">
                    <i className="flaticon-fast-forward-double-right-arrows-symbol"></i>{" "}
                    Explore More
                  </a>
                </div> */}
              </div>
            </div>
          </div>
        </div>

        {/* <!-- vector --> */}
        <div className="ul-about-vectors mt-5">
          {/* <img
            src="/img/about-vector-1.png"
            alt="vector"
            className="vector-1"
          /> */}
        </div>

        <div className="ul-stats ul-section-spacing py-5">
          <div className="ul-container">
            <div className="ul-stats-wrapper wow animate__fadeInUp text-center">
              <div className="ul-section-heading-center wow animate__fadeInUp">
                <h2 className="ul-section-title">Beneficiaries</h2>
              </div>

              {/* Mobile: 1 per row | ≥md: 2 per row | centered */}
              <div className="row  row-cols-1 gap-10 row-cols-md-4 justify-content-center">
                <div className="col d-flex justify-content-center">
                  <div className="ul-stats-item w-80 h-80">
                    <FontAwesomeIcon icon={faHandshake}
                      size="3x"
                      style={{ marginBottom: 10 }}
                    />
                    <span className="number">15</span>
                    <span className="txt">Sessions was conduct</span>
                  </div>
                </div>
                <div className="col d-flex justify-content-center">
                  <div className="ul-stats-item w-80 h-80">
                    <FontAwesomeIcon
                      icon={faUsers}
                      size="3x"
                      style={{ marginBottom: 10 }}
                    />
                    <span className="number"> 300 </span>
                    <span className="txt">Participants</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
