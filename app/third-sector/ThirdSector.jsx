import Link from "next/link";

export function ThirdSector() {
  return (
    <main className="bg-[#f4f4f4]">
      {/* BREADCRUMBS SECTION START */}
      <section className="ul-breadcrumb ul-section-spacing ThirdSector-header">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Third Sector</h2>

          <ul className="ul-breadcrumb-nav">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>
            <li>Third Sector</li>
          </ul>
        </div>
      </section>
      {/* BREADCRUMBS SECTION END */}

      <div className="ul-section-spacing">
        <div className="ul-container">
          <div className="row ul-bs-row gy-5 flex-column-reverse flex-md-row">
            <div>
              {/* Organizational Sustainability */}
              <div className="ul-blog ul-blog-2 ul-blog-inner">
                <div className="ul-blog-img education-section-img">
                  <img
                    src="/img/organizational-sustainability.jpg"
                    alt="Organizational Sustainability"
                  />
                </div>

                <div className="ul-blog-txt">
                  <h3 className="ul-blog-title">
                    Organizational Sustainability
                  </h3>

                  <p className="ul-blog-excerpt">
                    Organizational Sustainability Program was directly derived
                    from one of the main goals in our strategic plan under
                    which, non-financial related interventions are grouped. The
                    areas covered under this program is diverse, ranging from
                    developing individual staff with the right skills to ensuring
                    the organizations are being managed with a certain standard
                    of practices and governance.
                  </p>

                  <section className="ul-section-spacing overflow-hidden mt-0 pt-0">
                    <div className="ul-container">
                      <div className="row row-cols-md-3 row-cols-2 row-cols-xxs-1 ul-bs-row g-4">
                        {/* CSOLead */}
                        <div className="col">
                          <div className="ul-service ul-service--inner education-service-card bg-white">
                            <div className="ul-service-img education-logo-box">
                              <img
                                src="/img/third-1.png"
                                alt="CSOLead Logo"
                              />
                            </div>

                            <div className="ul-service-txt">
                              <h3 className="ul-service-title">
                                <Link href="/third-sector/Csolead">
                                  Leading to Create Impact
                                </Link>
                              </h3>

                              <p className="ul-service-descr">
                                CSOLead is a project focusing on empowering the
                                management team of the CSOs with the right
                                skills and know-how in running the third sector
                                organizations.
                              </p>

                              <Link
                                href="/third-sector/Csolead"
                                className="ul-service-btn"
                              >
                                <i className="flaticon-up-right-arrow"></i>{" "}
                                View Details
                              </Link>
                            </div>
                          </div>
                        </div>
                    
                    {/* FINMANAGE */}
                    <div className="col">
                      <div className="ul-service ul-service--inner education-service-card bg-white">
                        <div className="ul-service-img education-logo-box">
                          <img
                            src="/img/third-3.png"
                            alt="FINMANAGE Logo"
                          />
                        </div>

                        <div className="ul-service-txt">
                          <h3 className="ul-service-title">
                            <Link href="/third-sector/FinPro">
                              Toward World-class Accountability
                            </Link>
                          </h3>

                          <p className="ul-service-descr">
                            FinPro? Financial Management (FinPro) is an
                            organizational capacity building project developed
                            to help NAMA selected CSOs in managing their
                            financial according to standard best practices.
                          </p>

                          <Link
                            href="/third-sector/FinPro"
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

              {/* Financial Sustainability */}
              <div className="ul-blog ul-blog-2 ul-blog-inner">
                <div className="ul-blog-img education-section-img">
                  <img
                    src="/img/Financial-Sustainability.jpg"
                    alt="Financial Sustainability"
                  />
                </div>

                <div className="ul-blog-txt">
                  <h3 className="ul-blog-title">Financial Sustainability</h3>

                  <p className="ul-blog-excerpt">
                    As the name suggests, Financial Sustainability Program
                    emphasizes on developing the CSOs in financial management as
                    well as increasing the income generation.
                  </p>
                </div>
              </div>

              <section className="ul-section-spacing overflow-hidden mt-0 pt-0">
                <div className="ul-container">
                  <div className="row row-cols-md-3 row-cols-2 row-cols-xxs-1 ul-bs-row g-4">

                    
                    {/* CSO Social Loan */}
                    <div className="col">
                      <div className="ul-service ul-service--inner education-service-card bg-white">
                        <div className="ul-service-img education-logo-box">
                          <img
                            src="/img/third-4.png"
                            alt="CSO Social Loan Logo"
                          />
                        </div>

                        <div className="ul-service-txt">
                          <h3 className="ul-service-title">
                            <Link href="/third-sector/Social-loan">
                              Planting the seed for future Growth
                            </Link>
                          </h3>

                          <p className="ul-service-descr">
                            CSO Social Loan is a project designed to help NAMA
                            selected CSOs in becoming financially sustainable
                            through income diversifications.
                          </p>

                          <Link
                            href="/third-sector/Social-loan"
                            className="ul-service-btn"
                          >
                            <i className="flaticon-up-right-arrow"></i> View
                            Details
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* SUSTAIN */}
                    <div className="col">
                      <div className="ul-service ul-service--inner education-service-card bg-white">
                        <div className="ul-service-img education-logo-box">
                          <img src="/img/third-5.png" alt="SUSTAIN Logo" />
                        </div>

                        <div className="ul-service-txt">
                          <h3 className="ul-service-title">
                            <Link href="/third-sector/Sustain">
                              Towards a sustainable civil society
                            </Link>
                          </h3>

                          <p className="ul-service-descr">
                            SUSTAIN is a project where CSOs’ human capital will
                            be developed in the area of fundraising and
                            sustainability with the aim to achieve financial
                            sustainability.
                          </p>

                          <Link
                            href="/third-sector/Sustain"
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
    </main>
  );
}