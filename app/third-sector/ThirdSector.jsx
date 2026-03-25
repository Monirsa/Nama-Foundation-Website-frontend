import Link from "next/link";

export function ThirdSector() {
  return (
    <main className="bg-[#f4f4f4]">
      {/* <!-- BREADCRUMBS SECTION START --> */}
      <section className="ul-breadcrumb ul-section-spacing ThirdSector-header">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Third Sector</h2>
          <ul className="ul-breadcrumb-nav">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <span class="separator">
                <i class="flaticon-right"></i>
              </span>
            </li>
            <li>Third Sector</li>
          </ul>
        </div>
      </section>
      {/* <!-- BREADCRUMBS SECTION END --> */}

      <div class="ul-section-spacing">
        <div class="ul-container">
          <div class="row ul-bs-row gy-5 flex-column-reverse flex-md-row">
            {/* <!-- left/blogs --> */}
            <div class="">
              {/* <!-- blogs --> */}
              <div>
                {/* <!-- single blog --> */}
                <div class="ul-blog ul-blog-2 ul-blog-inner">
                  <div class="ul-blog-img">
                    <img src="/img/organizational-sustainability.jpg" alt="Blog Image" />
                  </div>
                  <div class="ul-blog-txt">
                    <a class="ul-blog-title">organizational sustainability</a>
                    <p class="ul-blog-excerpt">
                      Organizational Sustainability Program was directly derived
                      from one of the main goals in our strategic plan under
                      which, non-financial related interventions are grouped.
                      The areas covered under this program is diverse, ranging
                      from developing individual staff with the right skills to
                      ensuring the organizations are being managed with a
                      certain standard of practices and governance.
                    </p>
                    <section class=" ul-section-spacing overflow-hidden mt-0 pt-0">
                      <div class="ul-container">
                        <div class="row row-cols-md-3 row-cols-2 row-cols-xxs-1 ul-bs-row">
                          {/* <!-- single slide --> */}

                          {/* <!-- single slide --> */}
                          <div class="col">
                            <div class="ul-service ul-service--inner bg-white">
                              <div class="ul-service-img">
                                <img
                                  src="/img/third-1.png"
                                  alt="Service Image"
                                />
                              </div>
                              <div class="ul-service-txt">
                                <h3 class="ul-service-title">
                                  <a href="education-sector/roots">
                                    Leading to Create Impact{" "}
                                  </a>
                                </h3>
                                <p class="ul-service-descr">
                                  CSOLead is a project focusing on empowering
                                  the management team of the CSOs with the right
                                  skills and know-how in running the third
                                  sector organizations.
                                </p>
                                <a
                                  href="education-sector/roots"
                                  class="ul-service-btn"
                                >
                                  <i class="flaticon-up-right-arrow"></i> View
                                  Details
                                </a>
                              </div>
                            </div>
                          </div>

                          {/* <!-- single slide --> */}
                          <div class="col">
                            <div class="ul-service ul-service--inner bg-white">
                              <div class="ul-service-img">
                                <img
                                  src="/img/third-2.png"
                                  alt="Service Image"
                                />
                              </div>
                              <div class="ul-service-txt">
                                <h3 class="ul-service-title">
                                  <a href="education-sector/edulead">
                                    Empowering Talents{" "}
                                  </a>
                                </h3>
                                <p class="ul-service-descr">
                                  UPSKILL aims to increase the human capital of
                                  the CSOs through various capacity building
                                  programs. As the name suggests, staff of our
                                  CSOs will be given the opportunity to improve
                                  the skills that are required by the
                                  organization.
                                </p>
                                <a
                                  href="education-sector/edulead"
                                  class="ul-service-btn"
                                >
                                  <i class="flaticon-up-right-arrow"></i> View
                                  Details
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>
                    {/* <!-- SERVICES SECTION END --> */}

                    {/* <a href="blog-details.html" class="ul-btn">
                      <i class="flaticon-fast-forward-double-right-arrows-symbol"></i>{" "}
                      Read More
                    </a> */}
                  </div>
                </div>

                {/* <!-- single blog --> */}
                <div class="ul-blog ul-blog-2 ul-blog-inner">
                  <div class="ul-blog-img">
                    <img src="/img/Financial-Sustainability.jpg" alt="Blog Image" />
                  </div>
                  <div class="ul-blog-txt">
                    <a href="blog-details.html" class="ul-blog-title">
                      Financial Sustainability
                    </a>
                    <p class="ul-blog-excerpt">
                      As the name suggests, Financial Sustainability Program
                      emphasizes on developing the CSOs in financial management
                      as well as increasing the income generation.
                    </p>
                  </div>
                </div>

                <section class=" ul-section-spacing overflow-hidden mt-0 pt-0">
                  <div class="ul-container">
                    <div class="row row-cols-md-3 row-cols-2 row-cols-xxs-1 ul-bs-row mt-0 pt-0">
                      {/* <!-- single slide --> */}
                      <div class="col">
                        <div class="ul-service ul-service--inner bg-white">
                          <div class="ul-service-img">
                            <img
                              src="/img/third-3.png"
                              alt="Service Image"
                            />
                          </div>
                          <div class="ul-service-txt">
                            <h3 class="ul-service-title">
                              <a href="education-sector/act">
                                Toward World-class Accountability{" "}
                              </a>
                            </h3>
                            <p class="ul-service-descr">
                              FINMANAGE? Financial Management (Fin-MANAGE) is an
                              organizational capacity building project developed
                              to help NAMA selected CSOs in managing their
                              financial according to standard best practices.
                            </p>
                            <a
                              href="education-sector/act"
                              class="ul-service-btn"
                            >
                              <i class="flaticon-up-right-arrow"></i> View
                              Details
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* <!-- single slide --> */}
                      <div class="col">
                        <div class="ul-service ul-service--inner bg-white">
                          <div class="ul-service-img">
                            <img
                              src="/img/third-4.png"
                              alt="Service Image"
                            />
                          </div>
                          <div class="ul-service-txt">
                            <h3 class="ul-service-title">
                              <a href="education-sector/bright">
                                Planting the seed for future Growth{" "}
                              </a>
                            </h3>
                            <p class="ul-service-descr">
                              CSO Social Loan is a project designed to help NAMA
                              selected CSOs in becoming financially sustainable
                              through income diversifications.
                            </p>
                            <a
                              href="education-sector/bright"
                              class="ul-service-btn"
                            >
                              <i class="flaticon-up-right-arrow"></i> View
                              Details
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* <!-- single slide --> */}
                      <div class="col">
                        <div class="ul-service ul-service--inner bg-white">
                          <div class="ul-service-img">
                            <img
                              src="/img/third-5.png"
                              alt="Service Image"
                            />
                          </div>
                          <div class="ul-service-txt">
                            <h3 class="ul-service-title">
                              <a href="education-sector/fund">
                                Towards a sustainable civil society
                              </a>
                            </h3>
                            <p class="ul-service-descr">
                              SUSTAIN is a project where CSOs’ human capital
                              will be developed in the area of fundraising and
                              sustainability with the aim to achieve financial
                              sustainability.
                            </p>
                            <a
                              href="education-sector/fund"
                              class="ul-service-btn"
                            >
                              <i class="flaticon-up-right-arrow"></i> View
                              Details
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
                {/* <!-- SERVICES SECTION END --> */}
                {/* <!-- single blog --> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
