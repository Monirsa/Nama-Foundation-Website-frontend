import Link from "next/link";

export function Education() {
  return (
    <main className="bg-[#f4f4f4]">
      {/* BREADCRUMBS SECTION START */}
      <section className="ul-breadcrumb ul-section-spacing EducationSector-header">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Education Sector</h2>
          <ul className="ul-breadcrumb-nav">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>
            <li>Education Sector</li>
          </ul>
        </div>
      </section>
      {/* BREADCRUMBS SECTION END */}

      <div className="ul-section-spacing">
        <div className="ul-container">
          <div className="row ul-bs-row gy-5 flex-column-reverse flex-md-row">
            <div>
              {/* Institutional Development */}
              <div className="ul-blog ul-blog-2 ul-blog-inner">
                <div className="ul-blog-img education-section-img">
                  <img
                    src="/img/InstitutionalDevelopment.jpg"
                    alt="Institutional Development"
                  />
                </div>

                <div className="ul-blog-txt">
                  <h3 className="ul-blog-title">Institutional Development</h3>

                  <p className="ul-blog-excerpt">
                    Through the Institutional Development Program, NAMA schools
                    will undergo holistic transformation which will impact the
                    educators, the leaders, the system which the schools’
                    operations are being managed with, as well as the overall
                    schools’ environment.
                  </p>

                  <section className="ul-section-spacing overflow-hidden mt-0 pt-0">
                    <div className="ul-container">
                      <div className="row row-cols-md-3 row-cols-2 row-cols-xxs-1 ul-bs-row g-4">
                        <div className="col">
                          <div className="ul-service ul-service--inner education-service-card bg-white">
                            <div className="ul-service-img education-logo-box">
                              <img
                                src="/img/service-11.jpg"
                                alt="ROOTS Logo"
                              />
                            </div>

                            <div className="ul-service-txt">
                              <h3 className="ul-service-title">
                                <Link href="/education-sector/roots">
                                  Roadmap of Outstanding Educators (ROOTS)
                                </Link>
                              </h3>

                              <p className="ul-service-descr">
                                ROOTS is short for Roadmap of Outstanding
                                Educators which aim to improve educators’
                                competencies in areas that are relevant
                                especially in the 21st Century Education.
                              </p>

                              <Link
                                href="/education-sector/roots"
                                className="ul-service-btn"
                              >
                                <i className="flaticon-up-right-arrow"></i>{" "}
                                View Details
                              </Link>
                            </div>
                          </div>
                        </div>

                        <div className="col">
                          <div className="ul-service ul-service--inner education-service-card bg-white">
                            <div className="ul-service-img education-logo-box">
                              <img
                                src="/img/service-222.jpg"
                                alt="EDULEAD Logo"
                              />
                            </div>

                            <div className="ul-service-txt">
                              <h3 className="ul-service-title">
                                <Link href="/education-sector/edulead">
                                  EDULEAD - Transforming school leaders
                                </Link>
                              </h3>

                              <p className="ul-service-descr">
                                The Edulead Program develops master trainers
                                through year-long training and practice,
                                empowering school leaders for transformative,
                                rights-based education and fostering schools as
                                Centers of Excellence.
                              </p>

                              <Link
                                href="/education-sector/edulead"
                                className="ul-service-btn"
                              >
                                <i className="flaticon-up-right-arrow"></i>{" "}
                                View Details
                              </Link>
                            </div>
                          </div>
                        </div>

                        <div className="col">
                          <div className="ul-service ul-service--inner education-service-card bg-white">
                            <div className="ul-service-img education-logo-box">
                              <img
                                src="/img/service-33.jpg"
                                alt="School Management Logo"
                              />
                            </div>

                            <div className="ul-service-txt">
                              <h3 className="ul-service-title">
                                <Link href="/education-sector/school-management">
                                  School network management system
                                </Link>
                              </h3>

                              <p className="ul-service-descr">
                                The School Network Management System enhances
                                efficiency by digitizing and managing students,
                                staff, academics, fees, inventory, alumni, and
                                parents across NAMA-selected schools.
                              </p>

                              <Link
                                href="/education-sector/school-management"
                                className="ul-service-btn"
                              >
                                <i className="flaticon-up-right-arrow"></i>{" "}
                                View Details
                              </Link>
                            </div>
                          </div>
                        </div>

                        <div className="col">
                          <div className="ul-service ul-service--inner education-service-card bg-white">
                            <div className="ul-service-img education-logo-box">
                              <img
                                src="/img/service-22.jpg"
                                alt="School Improvement Logo"
                              />
                            </div>

                            <div className="ul-service-txt">
                              <h3 className="ul-service-title">
                                <Link href="/education-sector/school-improvement">
                                  SCHOOL IMPROVEMENT Towards a Conducive
                                  Environment
                                </Link>
                              </h3>

                              <p className="ul-service-descr">
                                School Improvement enhances NAMA schools’
                                learning environments through better
                                facilities—like internet, libraries, and
                                computers—while engaging communities to
                                contribute toward proposed development plans.
                              </p>

                              <Link
                                href="/education-sector/school-improvement"
                                className="ul-service-btn"
                              >
                                <i className="flaticon-up-right-arrow"></i>{" "}
                                View Details
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              </div>

              {/* Students Empowerment */}
              <div className="ul-blog ul-blog-2 ul-blog-inner">
                <div className="ul-blog-img education-section-img">
                  <img
                    src="/img/StudentsEmpowerment.jpg"
                    alt="Students Empowerment"
                  />
                </div>

                <div className="ul-blog-txt">
                  <h3 className="ul-blog-title">Students Empowerment</h3>

                  <p className="ul-blog-excerpt">
                    Students Empowerment program is focusing on the developing
                    students in NAMA schools to become catalysts of change in
                    their communities. The identified students will be provided
                    with customized initiatives which will help them to become a
                    better individual as well as to provide them with proper
                    guidance in realizing their true potential.
                  </p>
                </div>
              </div>

              <section className="ul-section-spacing overflow-hidden mt-0 pt-0">
                <div className="ul-container">
                  <div className="row row-cols-md-3 row-cols-2 row-cols-xxs-1 ul-bs-row g-4">
                    <div className="col">
                      <div className="ul-service ul-service--inner education-service-card bg-white">
                        <div className="ul-service-img education-logo-box">
                          <img src="/img/service-23.jpg" alt="ACT Logo" />
                        </div>

                        <div className="ul-service-txt">
                          <h3 className="ul-service-title">
                            <Link href="/education-sector/act">
                              Attitude Cultivates Transformation
                            </Link>
                          </h3>

                          <p className="ul-service-descr">
                            ACT empowers students through workshops and projects
                            to serve communities, fostering responsibility,
                            resourcefulness, and societal contribution.
                          </p>

                          <Link
                            href="/education-sector/act"
                            className="ul-service-btn"
                          >
                            <i className="flaticon-up-right-arrow"></i> View
                            Details
                          </Link>
                        </div>
                      </div>
                    </div>

                    <div className="col">
                      <div className="ul-service ul-service--inner education-service-card bg-white">
                        <div className="ul-service-img education-logo-box">
                          <img src="/img/service-2222.jpg" alt="Bright Logo" />
                        </div>

                        <div className="ul-service-txt">
                          <h3 className="ul-service-title">
                            <Link href="/education-sector/bright">
                              Nurturing Generations of Holistic Excellence
                            </Link>
                          </h3>

                          <p className="ul-service-descr">
                            Bright Program equips students to overcome
                            poverty-related barriers by fostering excellence in
                            academics, leadership, volunteerism, and ethics
                            through trained master trainers and localized
                            initiatives.
                          </p>

                          <Link
                            href="/education-sector/bright"
                            className="ul-service-btn"
                          >
                            <i className="flaticon-up-right-arrow"></i> View
                            Details
                          </Link>
                        </div>
                      </div>
                    </div>

                    <div className="col">
                      <div className="ul-service ul-service--inner education-service-card bg-white">
                        <div className="ul-service-img education-logo-box">
                          <img src="/img/service-21.jpg" alt="NAMA Fund Logo" />
                        </div>

                        <div className="ul-service-txt">
                          <h3 className="ul-service-title">
                            <Link href="/education-sector/fund">
                              NAMA FUND
                            </Link>
                          </h3>

                          <p className="ul-service-descr">
                            NAMA Fund provides interest-free convertible loans
                            for Bachelor, Master, and Doctoral studies,
                            fostering competitive graduates to drive national
                            development and address social challenges.
                          </p>

                          <Link
                            href="/education-sector/fund"
                            className="ul-service-btn"
                          >
                            <i className="flaticon-up-right-arrow"></i> View
                            Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Community */}
              <div className="ul-blog ul-blog-2 ul-blog-inner">
                <div className="ul-blog-img education-section-img">
                  <img src="/img/Community.jpg" alt="Community" />
                </div>

                <div className="ul-blog-txt">
                  <h3 className="ul-blog-title">
                    Community & Parents Participation
                  </h3>

                  <p className="ul-blog-excerpt">
                    Community & Parents Participation Program is addressing the
                    issue of lack of involvement by the parents/communities in
                    children’s education. Through this program more platforms
                    will be developed to encourage parents to participate through
                    which many activities and engagement sessions will be
                    planned and materialized.
                  </p>
                </div>
              </div>

              <section className="ul-section-spacing overflow-hidden mt-0 pt-0">
                <div className="ul-container">
                  <div className="row row-cols-md-3 row-cols-2 row-cols-xxs-1 ul-bs-row g-4">
                    <div className="col">
                      <div className="ul-service ul-service--inner education-service-card bg-white">
                        <div className="ul-service-img education-logo-box">
                          <img
                            src="/img/service-31.jpg"
                            alt="Parent School Logo"
                          />
                        </div>

                        <div className="ul-service-txt">
                          <h3 className="ul-service-title">
                            <Link href="/education-sector/parents-school">
                              Education Children Through Empowered Parents
                            </Link>
                          </h3>

                          <p className="ul-service-descr">
                            Parent School is a project, which aims to improve
                            parents’ involvement in the development of their
                            children.
                          </p>

                          <Link
                            href="/education-sector/parents-school"
                            className="ul-service-btn"
                          >
                            <i className="flaticon-up-right-arrow"></i> View
                            Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Malaysia Initiative */}
              <div className="ul-blog ul-blog-2 ul-blog-inner">
                <div className="ul-blog-img education-section-img">
                  <img
                    src="/img/MalaysiaInitiative.jpg"
                    alt="Malaysia Initiative"
                  />
                </div>

                <div className="ul-blog-txt">
                  <h3 className="ul-blog-title">Malaysia Initiative</h3>

                  <section className="ul-section-spacing overflow-hidden mt-0 pt-0">
                    <div className="ul-container">
                      <div className="row row-cols-md-3 row-cols-2 row-cols-xxs-1 ul-bs-row g-4">
                        <div className="col">
                          <div className="ul-service ul-service--inner education-service-card bg-white">
                            <div className="ul-service-img education-logo-box">
                              <img
                                src="/img/service-51.jpg"
                                alt="NAMA Talk Logo"
                              />
                            </div>

                            <div className="ul-service-txt">
                              <h3 className="ul-service-title">
                                <Link href="/education-sector/nama-talk">
                                  Think ahead lifting up communities
                                </Link>
                              </h3>

                              <p className="ul-service-descr">
                                NAMA Talk is a platform where NGOs, NPOs, CBOs,
                                SEs, and government entities share expertise
                                through engaging knowledge-sharing sessions with
                                participants.
                              </p>

                              <Link
                                href="/education-sector/nama-talk"
                                className="ul-service-btn"
                              >
                                <i className="flaticon-up-right-arrow"></i>{" "}
                                View Details
                              </Link>
                            </div>
                          </div>
                        </div>

                        <div className="col">
                          <div className="ul-service ul-service--inner education-service-card bg-white">
                            <div className="ul-service-img education-logo-box">
                              <img
                                src="/img/service-52.jpg"
                                alt="NAMA Dialogue Logo"
                              />
                            </div>

                            <div className="ul-service-txt">
                              <h3 className="ul-service-title">
                                <Link href="/education-sector/nama-dialogue">
                                  Connecting Youth with Experts and Ideas
                                </Link>
                              </h3>

                              <p className="ul-service-descr">
                                NAMA Dialogue connects youth with experts
                                through facilitated university dialogues,
                                fostering deeper understanding of complex social
                                challenges and diverse perspectives.
                              </p>

                              <Link
                                href="/education-sector/nama-dialogue"
                                className="ul-service-btn"
                              >
                                <i className="flaticon-up-right-arrow"></i>{" "}
                                View Details
                              </Link>
                            </div>
                          </div>
                        </div>

                        <div className="col">
                          <div className="ul-service ul-service--inner education-service-card bg-white">
                            <div className="ul-service-img education-logo-box">
                              <img
                                src="/img/service-53.jpg"
                                alt="NAMA Summit Logo"
                              />
                            </div>

                            <div className="ul-service-txt">
                              <h3 className="ul-service-title">
                                <Link href="/education-sector/nama-summit">
                                  Breaking Barriers in Global Education
                                </Link>
                              </h3>

                              <p className="ul-service-descr">
                                NAMA Summit connects educators, innovators, and
                                global leaders to discuss inclusive education,
                                collaboration, and innovative solutions for
                                expanding access to quality learning worldwide.
                              </p>

                              <Link
                                href="/education-sector/nama-summit"
                                className="ul-service-btn"
                              >
                                <i className="flaticon-up-right-arrow"></i>{" "}
                                View Details
                              </Link>
                            </div>
                          </div>
                        </div>

                        <div className="col">
                          <div className="ul-service ul-service--inner education-service-card bg-white">
                            <div className="ul-service-img education-logo-box">
                              <img
                                src="/img/service-54.jpg"
                                alt="NAMA Forum Logo"
                              />
                            </div>

                            <div className="ul-service-txt">
                              <h3 className="ul-service-title">
                                <Link href="/education-sector/nama-forum">
                                  Engaging Youth in Meaningful Dialogue
                                </Link>
                              </h3>

                              <p className="ul-service-descr">
                                NAMA Forum is a platform for NAMA and partner(s)
                                to engage university students / NGOs to discuss
                                social challenges through facilitated
                                discussions. These one-day or half-day talks,
                                forums, or workshops feature international and
                                local speakers sharing their expertise.
                              </p>

                              <Link
                                href="/education-sector/nama-forum"
                                className="ul-service-btn"
                              >
                                <i className="flaticon-up-right-arrow"></i>{" "}
                                View Details
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Education Loans */}
                  <div className="ul-blog ul-blog-2 ul-blog-inner">
                    <div className="ul-blog-img education-section-img">
                      <img
                        src="/img/Education-Loans.jpg"
                        alt="Education Loans"
                      />
                    </div>

                    <div className="ul-blog-txt">
                      <h3 className="ul-blog-title">Education Loans</h3>
                    </div>
                  </div>
                </div>

                <section className="ul-section-spacing overflow-hidden mt-0 pt-0">
                  <div className="ul-container">
                    <div className="row row-cols-md-3 row-cols-2 row-cols-xxs-1 ul-bs-row g-4">
                      <div className="col">
                        <div className="ul-service ul-service--inner education-service-card bg-white">
                          <div className="ul-service-img education-logo-box">
                            <img src="/img/aedt.jpeg" alt="AEDT Logo" />
                          </div>

                          <div className="ul-service-txt">
                            <h3 className="ul-service-title">
                              <Link href="/education-sector/AEDT">
                                Africa Education Development Trust
                              </Link>
                            </h3>

                            <p className="ul-service-descr">
                              Africa Education Development Trust project
                              provides education financial assistance to Kenya
                              students to allow students to enroll in tertiary
                              education.
                            </p>

                            <Link
                              href="/education-sector/AEDT"
                              className="ul-service-btn"
                            >
                              <i className="flaticon-up-right-arrow"></i> View
                              Details
                            </Link>
                          </div>
                        </div>
                      </div>

                      <div className="col">
                        <div className="ul-service ul-service--inner education-service-card bg-white">
                          <div className="ul-service-img education-logo-box">
                            <img src="/img/tedt.jpg" alt="TEDT Logo" />
                          </div>

                          <div className="ul-service-txt">
                            <h3 className="ul-service-title">
                              <Link href="/education-sector/TEDT">
                                Tanzania Education Development Trust
                              </Link>
                            </h3>

                            <p className="ul-service-descr">
                              Tanzania Education Development Trust project
                              provides education financial assistance to
                              Tanzania students to allow students to enroll in
                              tertiary education.
                            </p>

                            <Link
                              href="/education-sector/TEDT"
                              className="ul-service-btn"
                            >
                              <i className="flaticon-up-right-arrow"></i> View
                              Details
                            </Link>
                          </div>
                        </div>
                      </div>

                      <div className="col">
                        <div className="ul-service ul-service--inner education-service-card bg-white">
                          <div className="ul-service-img education-logo-box">
                            <img src="/img/eai.jpg" alt="EAI Logo" />
                          </div>

                          <div className="ul-service-txt">
                            <h3 className="ul-service-title">
                              <Link href="/education-sector/EAI">
                                Education Aid International
                              </Link>
                            </h3>

                            <p className="ul-service-descr">
                              Education Aid International project provides
                              education financial assistance to Indonesia
                              students to allow students to enroll in tertiary
                              education.
                            </p>

                            <Link
                              href="/education-sector/EAI"
                              className="ul-service-btn"
                            >
                              <i className="flaticon-up-right-arrow"></i> View
                              Details
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}