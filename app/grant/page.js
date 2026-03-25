"use client";

const navy = "#121235";
const gold = "#ddba3a";

export default function GrantPage() {
  return (
    <>
      {/* BREADCRUMBS SECTION START */}
      <section className="ul-breadcrumb ul-section-spacing Grant-header">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Grant</h2>
          <ul className="ul-breadcrumb-nav">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>
            <li>Grant</li>
          </ul>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="ul-section-spacing ul-inner-container">
          <div
            style={{
            maxWidth: "clamp(700px, 75vw, 1000px)",
            margin: "0 auto",
            marginBottom: "clamp(50px, 5vw, 100px)",
          }}
        >
          <h2
            className="ul-section-title"
            style={{
              color: navy,
              marginBottom: "clamp(20px, 2vw, 35px)",
              fontSize: "clamp(32px, 3.5vw, 60px)",
              fontWeight: 900,
              fontFamily: "var(--font-quicksand)",
            }}
          >
            For Sustainable Development
          </h2>
        {/* Introduction Section */}
        <div
          style={{
            maxWidth: "clamp(700px, 75vw, 1000px)",
            margin: "0 auto",
            marginBottom: "clamp(50px, 5vw, 100px)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "clamp(20px, 2vw, 30px)",
            }}
          >
            <p
              className="ul-section-descr"
              style={{
                color: "var(--ul-black)",
                lineHeight: 1.9,
                fontSize: "clamp(16px, 1.3vw, 20px)",
                fontFamily: "var(--font-quicksand)",
              }}
            >
              At NAMA Foundation, we manage charity grants a little differently.
              Because our aim is to ensure sustainability of the charitable
              works in our countries of focus. We are offering this grant to
              provide help where it is most needed within the education and
              third sector.
            </p>

            <p
              className="ul-section-descr"
              style={{
                color: "var(--ul-black)",
                lineHeight: 1.9,
                fontSize: "clamp(16px, 1.3vw, 20px)",
                fontFamily: "var(--font-quicksand)",
              }}
            >
              We don't look for the obvious recipients and attempt to build
              initiatives where we think we should. Instead we offer support to
              those who might have 'fallen through the cracks', the people that
              would otherwise be overlooked.
            </p>

            <p
              className="ul-section-descr"
              style={{
                color: "var(--ul-black)",
                lineHeight: 1.9,
                fontSize: "clamp(16px, 1.3vw, 20px)",
                fontFamily: "var(--font-quicksand)",
              }}
            >
              We partner with people who not only need genuine assistance, but
              who already have great ideas and strategies to create change. In
              this way, we can offer the most effective support, ensuring our
              recipient are able to deliver their services to the community in
              the best way possible.
            </p>

            {/* Golden line separator */}
            <div
              style={{
                height: "3px",
                width: "clamp(100px, 15vw, 200px)",
                backgroundColor: gold,
                marginTop: "clamp(20px, 2vw, 30px)",
                marginBottom: "clamp(10px, 1vw, 20px)",
              }}
            />
          </div>
        </div>
        </div>

        {/* How it Works Section */}
        <div
          style={{
            maxWidth: "clamp(700px, 75vw, 1000px)",
            margin: "0 auto",
            marginBottom: "clamp(50px, 5vw, 100px)",
          }}
        >
          <h2
            className="ul-section-title"
            style={{
              color: navy,
              marginBottom: "clamp(20px, 2vw, 35px)",
              fontSize: "clamp(32px, 3.5vw, 60px)",
              fontWeight: 900,
              fontFamily: "var(--font-quicksand)",
            }}
          >
            How it Works?
          </h2>
          <p
            className="ul-section-descr"
            style={{
              color: "var(--ul-black)",
              lineHeight: 1.9,
              fontSize: "clamp(16px, 1.3vw, 20px)",
              fontFamily: "var(--font-quicksand)",
            }}
          >
            NAMA Foundation provides charity grants to eligible applicants. Once
            accepted as an eligible applicant, we will work closely with you and
            your organization to understand exactly what is needed, so we can
            ensure you receive the best quality outcomes.
          </p>
        </div>

        {/* Our Areas of Focus Section */}
        <div
          style={{
            maxWidth: "clamp(700px, 75vw, 1000px)",
            margin: "0 auto",
            marginBottom: "clamp(50px, 5vw, 100px)",
          }}
        >
          <h2
            className="ul-section-title"
            style={{
              color: navy,
              marginBottom: "clamp(20px, 2vw, 35px)",
              fontSize: "clamp(32px, 3.5vw, 60px)",
              fontWeight: 900,
              fontFamily: "var(--font-quicksand)",
            }}
          >
            Our Areas of Focus
          </h2>
          <p
            className="ul-section-descr"
            style={{
              color: "var(--ul-black)",
              lineHeight: 1.9,
              fontSize: "clamp(16px, 1.3vw, 20px)",
              fontFamily: "var(--font-quicksand)",
              marginBottom: "clamp(25px, 2.5vw, 40px)",
            }}
          >
            Your great ideas should support our areas of focus listed below;
          </p>

          {/* Education bullet */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "clamp(30px, 3vw, 50px)",
            }}
          >
            <div
              style={{
                width: "12px",
                height: "12px",
                backgroundColor: gold,
                marginRight: "12px",
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: "clamp(18px, 1.5vw, 24px)",
                fontWeight: 600,
                color: navy,
                fontFamily: "var(--font-quicksand)",
              }}
            >
              Education
            </span>
          </div>

          {/* Numbered List - Two Columns */}
          <div
            className="grid grid-cols-1 md:grid-cols-2"
            style={{
              gap: "clamp(20px, 2.5vw, 35px)",
              rowGap: "clamp(25px, 3vw, 40px)",
            }}
          >
            {[
              "Empowering School Leadership",
              "Empowering Educators",
              "Developing Students",
              "Empowering Parents of Students",
              "Empowering Community",
              "Accessibility to Education",
              "Research, Development and Recognition",
            ].map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "clamp(12px, 1.5vw, 20px)",
                }}
              >
                <span
                  style={{
                    fontSize: "clamp(32px, 3.5vw, 56px)",
                    fontWeight: 900,
                    color: gold,
                    fontFamily: "var(--font-quicksand)",
                    lineHeight: 1,
                    flexShrink: 0,
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  style={{
                    fontSize: "clamp(16px, 1.3vw, 20px)",
                    color: "var(--ul-black)",
                    fontFamily: "var(--font-quicksand)",
                    lineHeight: 1.6,
                    paddingTop: "clamp(8px, 0.8vw, 12px)",
                  }}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Third Sector Section */}
        <div
          style={{
            maxWidth: "clamp(700px, 75vw, 1000px)",
            margin: "0 auto",
            marginBottom: "clamp(50px, 5vw, 100px)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "clamp(20px, 2vw, 35px)",
            }}
          >
            <div
              style={{
                width: "12px",
                height: "12px",
                backgroundColor: gold,
                marginRight: "12px",
                flexShrink: 0,
              }}
            />
            <h2
              className="ul-section-title"
              style={{
                color: navy,
                fontSize: "clamp(32px, 3.5vw, 60px)",
                fontWeight: 900,
                fontFamily: "var(--font-quicksand)",
                margin: 0,
              }}
            >
              Third Sector
            </h2>
          </div>

          {/* Numbered List */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "clamp(20px, 2.5vw, 30px)",
            }}
          >
            {[
              "Organizational Development",
              "Financial Sustainability",
              "Community Engagement",
            ].map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "clamp(12px, 1.5vw, 20px)",
                }}
              >
                <span
                  style={{
                    fontSize: "clamp(32px, 3.5vw, 56px)",
                    fontWeight: 900,
                    color: gold,
                    fontFamily: "var(--font-quicksand)",
                    lineHeight: 1,
                    flexShrink: 0,
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  style={{
                    fontSize: "clamp(16px, 1.3vw, 20px)",
                    color: "var(--ul-black)",
                    fontFamily: "var(--font-quicksand)",
                    lineHeight: 1.6,
                    paddingTop: "clamp(8px, 0.8vw, 12px)",
                  }}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Eligibility Criteria Section */}
        <div
          style={{
            maxWidth: "clamp(700px, 75vw, 1000px)",
            margin: "0 auto",
            marginBottom: "clamp(50px, 5vw, 100px)",
          }}
        >
          <h2
            className="ul-section-title"
            style={{
              color: navy,
              marginBottom: "clamp(20px, 2vw, 35px)",
              fontSize: "clamp(32px, 3.5vw, 60px)",
              fontWeight: 900,
              fontFamily: "var(--font-quicksand)",
            }}
          >
            Eligibility Criteria
          </h2>
          <p
            className="ul-section-descr"
            style={{
              color: "var(--ul-black)",
              lineHeight: 1.9,
              fontSize: "clamp(16px, 1.3vw, 20px)",
              fontFamily: "var(--font-quicksand)",
              marginBottom: "clamp(20px, 2vw, 30px)",
            }}
          >
            To be eligible for our grants, applicants must fit the following
            criteria:
          </p>

          {/* Bullet Points */}
          <ul
            style={{
              listStyle: "none",
              paddingLeft: 0,
              marginBottom: "clamp(25px, 2.5vw, 40px)",
            }}
          >
            <li
              style={{
                display: "flex",
                alignItems: "flex-start",
                marginBottom: "clamp(12px, 1.2vw, 18px)",
              }}
            >
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  backgroundColor: gold,
                  marginRight: "12px",
                  marginTop: "6px",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: "clamp(16px, 1.3vw, 20px)",
                  color: "var(--ul-black)",
                  fontFamily: "var(--font-quicksand)",
                  lineHeight: 1.8,
                }}
              >
                Must be a registered organisation (NGO/NPO/Civil Society)
              </span>
            </li>
            <li
              style={{
                display: "flex",
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  backgroundColor: gold,
                  marginRight: "12px",
                  marginTop: "6px",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: "clamp(16px, 1.3vw, 20px)",
                  color: "var(--ul-black)",
                  fontFamily: "var(--font-quicksand)",
                  lineHeight: 1.8,
                }}
              >
                Applicants must be based in our 5 countries of focus,
              </span>
            </li>
          </ul>

          {/* Countries List */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "clamp(15px, 1.5vw, 25px)",
            }}
          >
            {["Indonesia", "Kyrgyzstan", "Tanzania"].map((country, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "clamp(12px, 1.5vw, 20px)",
                }}
              >
                <span
                  style={{
                    fontSize: "clamp(32px, 3.5vw, 56px)",
                    fontWeight: 900,
                    color: gold,
                    fontFamily: "var(--font-quicksand)",
                    lineHeight: 1,
                    flexShrink: 0,
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  style={{
                    fontSize: "clamp(16px, 1.3vw, 20px)",
                    color: "var(--ul-black)",
                    fontFamily: "var(--font-quicksand)",
                    lineHeight: 1.6,
                    paddingTop: "clamp(8px, 0.8vw, 12px)",
                  }}
                >
                  {country}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer Section */}
        <div
          style={{
            maxWidth: "clamp(700px, 75vw, 1000px)",
            margin: "0 auto",
            marginBottom: "clamp(50px, 5vw, 100px)",
          }}
        >
          <h2
            className="ul-section-title"
            style={{
              color: navy,
              marginBottom: "clamp(20px, 2vw, 35px)",
              fontSize: "clamp(32px, 3.5vw, 60px)",
              fontWeight: 900,
              fontFamily: "var(--font-quicksand)",
            }}
          >
            Disclaimer
          </h2>
          <p
            className="ul-section-descr"
            style={{
              color: "var(--ul-black)",
              lineHeight: 1.9,
              fontSize: "clamp(16px, 1.3vw, 20px)",
              fontFamily: "var(--font-quicksand)",
            }}
          >
            NAMA FOUNDATION reserves the rights to review the value of awards at
            any time (and if such changes are made, the value of grant will be
            changed and the effective date will be informed to the successful
            application).
          </p>
        </div>

        {/* HOW TO APPLY Section */}
        <div
          style={{
            maxWidth: "clamp(700px, 75vw, 1000px)",
            margin: "0 auto",
          }}
        >
          <h2
            className="ul-section-title"
            style={{
              color: navy,
              marginBottom: "clamp(20px, 2vw, 35px)",
              fontSize: "clamp(32px, 3.5vw, 60px)",
              fontWeight: 900,
              fontFamily: "var(--font-quicksand)",
            }}
          >
            HOW TO APPLY
          </h2>
          <ul style={{ listStyle: "none", paddingLeft: 0 }}>
            <li
              style={{
                display: "flex",
                alignItems: "flex-start",
                marginBottom: "clamp(12px, 1.2vw, 18px)",
              }}
            >
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  backgroundColor: gold,
                  marginRight: "12px",
                  marginTop: "6px",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: "clamp(16px, 1.3vw, 20px)",
                  color: "var(--ul-black)",
                  fontFamily: "var(--font-quicksand)",
                  lineHeight: 1.8,
                }}
              >
                All applications should be made ONLINE through NAMA FOUNDATION
              </span>
            </li>
            <li
              style={{
                display: "flex",
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  backgroundColor: gold,
                  marginRight: "12px",
                  marginTop: "6px",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: "clamp(16px, 1.3vw, 20px)",
                  color: "var(--ul-black)",
                  fontFamily: "var(--font-quicksand)",
                  lineHeight: 1.8,
                }}
              >
                Application closed on Monday, 31 August 2018 (GMT+3)
              </span>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
