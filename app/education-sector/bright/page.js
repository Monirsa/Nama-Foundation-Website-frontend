import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap } from "@fortawesome/free-solid-svg-icons";
import { faSchool } from "@fortawesome/free-solid-svg-icons";
import { faUsers } from "@fortawesome/free-solid-svg-icons";
import { faSeedling } from "@fortawesome/free-solid-svg-icons";

export default function Bright() {
  return (
    <main>
        <section class="ul-breadcrumb ul-section-spacing" style={{ background: "var(--ul-bg-light)" }}>
        <div class="ul-container">
          <h2 class="ul-breadcrumb-title">Bright </h2>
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
            <li>Bright</li>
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
                    src="/img/service-2222.jpg"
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
                  STUDENT EMPOWERMENT
                </span>
                <h2 className="ul-section-title">
                  Nurturing Generations of Holistic Excellence
                </h2>
                <p className="ul-section-descr ">
                  For children growing up with the stress of poverty, the
                  cognitive, social and emotional barriers to learning are
                  enormous, but they also are predictable and recurring. They
                  form a pattern of unreadiness for students that is precisely
                  what makes it possible to design an intervention to address
                  them. To reach the new standards, much less the full potential
                  of each student, schools can no longer ignore these barriers
                  and challenges to teaching and learning. This is a development
                  program targeted for school students. This program aims to
                  develop four aspects of excellence within a student which is:
                  <ul>
                    <li>Excellence in Academic</li>
                    <li>Excellence in Leadership </li>
                    <li>Excellence in Volunteerism</li>
                    <li> Excellence in Ethics</li>
                  </ul>
                  Bright Program will focus on developing master trainers. These
                  cohort of master trainers will go through a one-year
                  development program consisting of face-to-face training,
                  online learning, assignments and practical at selected local
                  schools. Upon completion of this program, these master
                  trainers will be attached for one-year with NAMA Foundation
                  and empowered to localize this initiative coordinated by our
                  local partners.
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
                    <FontAwesomeIcon
                      icon={faSchool}
                      size="3x"
                      style={{ marginBottom: 10 }}
                    />
                    <span className="number">32</span>
                    <span className="txt">Schools</span>
                  </div>
                </div>

                <div className="col d-flex justify-content-center">
                  <div className="ul-stats-item w-80 h-80">
                    <FontAwesomeIcon
                      icon={faUsers}
                      size="3x"
                      style={{ marginBottom: 10 }}
                    />
                    <span className="number"> 1139</span>
                    <span className="txt">
                      Students
                    </span>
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
