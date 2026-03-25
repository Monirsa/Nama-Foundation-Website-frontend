import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap } from "@fortawesome/free-solid-svg-icons";
import { faSchool } from "@fortawesome/free-solid-svg-icons";
import { faUsers } from "@fortawesome/free-solid-svg-icons";
import { faSeedling } from "@fortawesome/free-solid-svg-icons";

export default function EDULEAD() {
  const items = [
    {
      title:
        "Become the Certified Edulead Master Trainer for your home country",
    },
    {
      title:
        "Understand School Leadership in the 21st Century – professional competencies of the school leader and leading people",
    },
    {
      title:
        "Leading Learning: what is effective teaching and learning and how does an effective leader monitor and develop staff",
    },
  ];
  return (
    <main>
      <section class="ul-breadcrumb ul-section-spacing" style={{ background: "blue" }}>
        <div class="ul-container">
          <h2 class="ul-breadcrumb-title">Edulead</h2>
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
            <li>Edulead</li>
          </ul>
        </div>
      </section>
      <section className="ul-about ul-section-spacing wow animate__fadeInUp bg-white">
        <div className="ul-container ">
          <div className="row row-cols-md-2 row-cols-1 align-items-center gy-4 ul-about-row">
            <div className="col">
              <div className="ul-about-imgs">
                <div className="img-wrapper">
                  <img
                    src="/img/service-222.jpg"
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
                  Institutional Development
                </span>
                <h2 className="ul-section-title">
                  EDULEAD - Transforming school leaders{" "}
                </h2>
                <p className="ul-section-descr ">
                  The need for a systematic approach to school leadership
                  development gains added significance in the context of the
                  rights-based approach to education which encompasses the right
                  of equal access to education, the right to quality education,
                  and the right to joyful learning environment; the fulfillment
                  of which depends to a great deal on effective school
                  leadership that engages in transformation of schools. This
                  calls for equipping school leaders with surfeit of skills and
                  knowledge that enable them to critically analyze the
                  challenges faced by and opportunities available to school in
                  the prevailing conditions. In this context it is important to
                  create structures and processes that encourage creativity and
                  innovation among school heads, teachers and students to enable
                  schools to transform into ‘Centers of Excellence’. This
                  demands total shift in the role of leadership that goes beyond
                  administrative and managerial responsibilities to proactive
                  practices for school transformation. Acknowledging the
                  importance of this issue, the Edulead Program is developed.
                  Edulead Program will focus on developing master trainers.
                  These cohort of master trainers will go through a one-year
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
        <section className="program-cover p-10 bg-white">
          <div className="container">
            <div className="text-center m-8 ">
              <h2 className="ul-section-title">What Will The Program Cover</h2>
              <p className="pc-subtitle">
                Upon completing the program participants will
              </p>
            </div>

            <div className="row g-5 justify-content-between">
              {/* 1 */}
              <div className="col-12 col-lg-4 d-flex">
                <div className="pc-item">
                  <span className="pc-badge">1</span>
                  <p className="pc-text">
                    Become the Certified Edulead Master Trainer for your home
                    country
                  </p>
                </div>
              </div>

              {/* 2 */}
              <div className="col-12 col-lg-4 d-flex border-start-lg">
                <div className="pc-item">
                  <span className="pc-badge">2</span>
                  <p className="pc-text">
                    Understand School Leadership in the 21st Century –
                    professional competencies of the school leader and leading
                    people
                  </p>
                </div>
              </div>

              {/* 3 */}
              <div className="col-12 col-lg-4 d-flex border-start-lg">
                <div className="pc-item">
                  <span className="pc-badge">3</span>
                  <p className="pc-text">
                    Leading Learning: what is effective teaching and learning
                    and how does an effective leader monitor and develop staff
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* <!-- vector --> */}
       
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
                    <span className="number">87 438</span>
                    <span className="txt">Students</span>
                  </div>
                </div>

                <div className="col d-flex justify-content-center">
                  <div className="ul-stats-item w-80 h-80">
                    <FontAwesomeIcon
                      icon={faUsers}
                      size="3x"
                      style={{ marginBottom: 10 }}
                    />
                    <span className="number"> 7 180 </span>
                    <span className="txt">Teachers</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="program-cover py-3">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="pc-title">What Will The Program Cover</h2>
            <p className="pc-subtitle">
              Upon completing the program participants will
            </p>
          </div>

          <div className="row g-5 justify-content-between">
            {/* 1 */}
            <div className="col-12 col-lg-4 d-flex">
              <div className="pc-item">
                <span className="pc-badge">1</span>
                <p className="pc-text">
                  Become the Certified Edulead Master Trainer for your home
                  country
                </p>
              </div>
            </div>

            {/* 2 */}
            <div className="col-12 col-lg-4 d-flex border-start-lg">
              <div className="pc-item">
                <span className="pc-badge">2</span>
                <p className="pc-text">
                  Understand School Leadership in the 21st Century –
                  professional competencies of the school leader and leading
                  people
                </p>
              </div>
            </div>

            {/* 3 */}
            <div className="col-12 col-lg-4 d-flex border-start-lg">
              <div className="pc-item">
                <span className="pc-badge">3</span>
                <p className="pc-text">
                  Leading Learning: what is effective teaching and learning and
                  how does an effective leader monitor and develop staff
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
