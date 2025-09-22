import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap } from "@fortawesome/free-solid-svg-icons";
import { faSchool } from "@fortawesome/free-solid-svg-icons";
import { faUsers } from "@fortawesome/free-solid-svg-icons";
import { faSeedling } from "@fortawesome/free-solid-svg-icons";

export default function Roots() {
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
      <section class="ul-breadcrumb ul-section-spacing">
        <div class="ul-container">
          <h2 class="ul-breadcrumb-title">Education Sector</h2>
          <ul class="ul-breadcrumb-nav">
            <li>
              <a href="index.html">Home</a>
            </li>
            <li>
              <span class="separator">
                <i class="flaticon-right"></i>
              </span>
            </li>
            <li>Education Sector</li>
          </ul>
        </div>
      </section>
      <section className="ul-about ul-section-spacing wow animate__fadeInUp">
        <div className="ul-container">
          <div className="row row-cols-md-2 row-cols-1 align-items-center gy-4 ul-about-row">
            <div className="col">
              <div className="ul-about-imgs">
                <div className="img-wrapper">
                  <img
                    src="/img/about-img.png"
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
                  Roadmap of Outstanding Educators (ROOTS){" "}
                </h2>
                <p className="ul-section-descr ">
                  ROOTS is short for Roadmap of Outstanding Educators which aim
                  to improve educators’ competencies in areas that are relevant
                  especially in the 21st Century Education. The ROOTS
                  Consultants were equipped with Facilitation and Gamification,
                  as well as Coaching and Mentoring skills. All these skills
                  combined enabled them to transfer the knowledge to other
                  educators based on FIRSTEdu Framework and Learner Experience
                  Coaching for Students (LXCstudents). FIRST is a comprehensive
                  scientific-based framework that promotes Active Deep Learner
                  eXperience and inspires a positive transformation in mindset &
                  behavior. FIRST Framework summarizes 15 principles of learner
                  eXperience categorized under 5 domains namely Focucing on the
                  Learner, Interacting within Positive Group Dynamics, Reviewing
                  Activities Within, Sequencing Activities, and Transforming
                  Learning into Performance. LXCstudents is a tool introduced to
                  transform teachers into educators by using coaching. It
                  provide basic coaching skills to enable teachers to coach
                  students outside classrooms.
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
                    <span className="number">87 438</span>
                    <span className="txt">Students</span>
                  </div>
                </div>

                <div className="col d-flex justify-content-center">
                  <div className="ul-stats-item">
                    <FontAwesomeIcon
                      icon={faUsers}
                      size="3x"
                      style={{ marginBottom: 10 }}
                    />
                    <span className="number"> 7 180 </span>
                    <span className="txt">
                      Teachers
                    </span>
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
