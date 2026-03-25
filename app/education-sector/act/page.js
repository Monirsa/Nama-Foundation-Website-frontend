import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap } from "@fortawesome/free-solid-svg-icons";
import { faSchool } from "@fortawesome/free-solid-svg-icons";
import { faUsers } from "@fortawesome/free-solid-svg-icons";
import { faSeedling } from "@fortawesome/free-solid-svg-icons";

export default function ACT() {
  return (
    <main>
        <section class="ul-breadcrumb ul-section-spacing" style={{ background: "blue" }}>
        <div class="ul-container">
          <h2 class="ul-breadcrumb-title">
            Attitude Cultivates Transformation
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
            <li>ACT</li>
          </ul>
        </div>
      </section>
      <section className="ul-about ul-section-spacing wow animate__fadeInUp  bg-white">
        <div className="ul-container">
          <div className="row row-cols-md-2 row-cols-1 align-items-center gy-4 ul-about-row">
            <div className="col">
              <div className="ul-about-imgs">
                <div className="img-wrapper">
                  <img
                    src="/img/service-23.jpg"
                    alt="Image"
                    className="img-about"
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
                  Attitude Cultivates Transformation{" "}
                </h2>
                <p className="ul-section-descr ">
                  ACT is a project that aims at building an integrated system in
                  schools to activate the participation of the students in
                  serving their communities and nation, by designing a
                  comprehensive and sustainable module. Students will be taught
                  to be resourceful and beneficial to others, and play important
                  roles in society. This will be achieved through a series of
                  workshops and well-planned community projects, developed and
                  run by the students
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
                <h2 className="ul-section-title text-white">Beneficiaries</h2>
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
                    <span className="number">994</span>
                    <span className="txt">Students</span>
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
