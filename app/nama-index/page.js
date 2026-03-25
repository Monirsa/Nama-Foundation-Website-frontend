'use client';

export default function NamaIndexPage() {
  return (
    <main>

      {/* Breadcrumb (UNCHANGED) */}
      <section className="ul-breadcrumb ul-section-spacing nama-index-header">
        <div className="ul-container">

          <h2 className="ul-breadcrumb-title">
            NAMA Index
          </h2>

          <ul className="ul-breadcrumb-nav">
            <li>
              <a href="/">Home</a>
            </li>

            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>

            <li>NAMA Index</li>
          </ul>

        </div>
      </section>


      {/* About Section */}
      <section className="py-5">
        <div className="ul-container text-center">

          <div className="d-flex justify-content-center mb-4">
            <img
              src="/img/logo4.png"
              alt="NAMA Logo"
              style={{
                height: "120px",
                width: "auto",
                objectFit: "contain"
              }}
            />
          </div>

          <h2
            className="ul-section-title"
            style={{
              fontSize: "40px",
              lineHeight: "1.2",
              marginBottom: "20px"
            }}
          >
            About the Index Assessment Application
          </h2>

          <p
            className="ul-section-descr mx-auto"
            style={{
              maxWidth: "900px",
              fontSize: "18px",
              lineHeight: "1.8",
              color: "#555"
            }}
          >
            The Index Assessment application is a comprehensive platform that
            allows schools to conduct self-assessments and generate reports
            based on the NAMA Index System. This system is built on NAMA's
            Theory of Change, a set of intended outcomes that define our
            mission to improve education.
          </p>

        </div>
      </section>


      {/* Key Features */}
      <section className="py-5">
        <div className="ul-container">

          <h2 className="ul-section-title text-center mb-4">
            Key Features and Functionalities
          </h2>

          <div className="row gy-4">

            <div className="col-lg-4 col-md-6">
              <div className="ul-card text-center p-4">
                <div className="mb-3">
                  <i className="flaticon-box" style={{ fontSize: "40px" }}></i>
                </div>
                <h4>Comprehensive Domains</h4>
                <p>
                  The application covers domains including School Life,
                  Learning Success, and Culture & Values with detailed
                  dimensions.
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="ul-card text-center p-4">
                <div className="mb-3">
                  <i className="flaticon-star" style={{ fontSize: "40px" }}></i>
                </div>
                <h4>Four Levels of Performance</h4>
                <p>
                  Performance is measured using four levels: Limited,
                  Developing, Achieved, and Exemplary.
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="ul-card text-center p-4">
                <div className="mb-3">
                  <i className="flaticon-comment" style={{ fontSize: "40px" }}></i>
                </div>
                <h4>Automated Reports</h4>
                <p>
                  Schools receive automated reports showing performance
                  insights and progress tracking.
                </p>
              </div>
            </div>

            <div className="col-lg-6 col-md-6">
              <div className="ul-card text-center p-4">
                <div className="mb-3">
                  <i className="flaticon-menu" style={{ fontSize: "40px" }}></i>
                </div>
                <h4>Easy-to-Use Interface</h4>
                <p>
                  A user-friendly interface allows staff members to navigate
                  the system easily.
                </p>
              </div>
            </div>

            <div className="col-lg-6 col-md-6">
              <div className="ul-card text-center p-4">
                <div className="mb-3">
                  <i className="flaticon-check-mark" style={{ fontSize: "40px" }}></i>
                </div>
                <h4>Secure Platform</h4>
                <p>
                  The system ensures confidentiality and integrity of school
                  assessment data.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* CTA Section */}
      <section className="py-5">
        <div className="ul-container">

          <div
            style={{
              background: "#0f172a",
              padding: "60px 50px",
              borderRadius: "14px",
              textAlign: "center",
              color: "#fff",
              maxWidth: "900px",
              margin: "0 auto"
            }}
          >

            <div
              style={{
                width: "70px",
                height: "4px",
                background: "#d4af37",
                margin: "0 auto 20px auto",
                borderRadius: "4px"
              }}
            ></div>

            <h2
              style={{
                fontSize: "40px",
                fontWeight: "700",
                marginBottom: "10px"
              }}
            >
              Start Your Assessment Today
            </h2>

            <p
              style={{
                fontSize: "18px",
                opacity: "0.85",
                marginBottom: "30px"
              }}
            >
              Discover How It Works!
            </p>

            <a
              href="https://index.namafoundation.org/accounts/signup?_gl=1*1w957ft*_ga*MjEwMzM4MTI5LjE3NzI0NDk4MzI.*_ga_Y7BXPMX6W1*czE3NzMyNzU4NzgkbzE4JGcxJHQxNzczMjc2MzE4JGo2MCRsMCRoMA.."
              className="ul-btn"
              style={{
                padding: "16px 36px",
                fontSize: "18px",
                borderRadius: "40px"
              }}
            >
              Register Now
            </a>

          </div>

        </div>
      </section>

    </main>
  );
}