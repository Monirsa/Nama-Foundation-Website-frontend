"use client";

const navy = "#000000";
const gold = "#ddba3a";

export default function GrantPage() {
  const educationFocus = [
    "Empowering School Leadership",
    "Empowering Educators",
    "Developing Students",
    "Empowering Parents of Students",
    "Empowering Community",
    "Accessibility to Education",
    "Research, Development and Recognition",
  ];

  const thirdSector = [
    "Organizational Development",
    "Financial Sustainability",
    "Community Engagement",
  ];

  const countries = ["Indonesia", "Kyrgyzstan", "Tanzania"];

  const sectionStyle = {
    maxWidth: "clamp(700px, 75vw, 1000px)",
    margin: "0 auto",
    marginBottom: "clamp(50px, 5vw, 90px)",
  };

  const titleStyle = {
    color: navy,
    marginBottom: "clamp(20px, 2vw, 35px)",
    fontSize: "clamp(32px, 3.5vw, 60px)",
    fontWeight: 900,
    fontFamily: "var(--font-quicksand)",
  };

  const paragraphStyle = {
    color: "var(--ul-black)",
    lineHeight: 1.9,
    fontSize: "clamp(16px, 1.3vw, 20px)",
    fontFamily: "var(--font-quicksand)",
  };

  const numberItemStyle = {
    display: "flex",
    alignItems: "flex-start",
    gap: "clamp(12px, 1.5vw, 20px)",
    padding: "18px 20px",
    borderRadius: "18px",
    background: "#ffffff",
    border: "1px solid rgba(18, 18, 53, 0.08)",
    boxShadow: "0 12px 35px rgba(18, 18, 53, 0.05)",
  };

  return (
    <>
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

      <section
        className="ul-section-spacing ul-inner-container"
        style={{
          background: "linear-gradient(180deg, #ffffff 0%, #f8f9fc 100%)",
        }}
      >
        <div style={sectionStyle}>
          <h2 className="ul-section-title" style={titleStyle}>
            For Sustainable Development
          </h2>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "clamp(20px, 2vw, 30px)",
              background: "#ffffff",
              padding: "clamp(26px, 3vw, 45px)",
              borderRadius: "26px",
              border: "1px solid rgba(18, 18, 53, 0.08)",
              boxShadow: "0 18px 50px rgba(18, 18, 53, 0.06)",
            }}
          >
            <p className="ul-section-descr" style={paragraphStyle}>
              At NAMA Foundation, we manage charity grants a little differently.
              Because our aim is to ensure sustainability of the charitable
              works in our countries of focus. We are offering this grant to
              provide help where it is most needed within the education and
              third sector.
            </p>

            <p className="ul-section-descr" style={paragraphStyle}>
              We don't look for the obvious recipients and attempt to build
              initiatives where we think we should. Instead we offer support to
              those who might have 'fallen through the cracks', the people that
              would otherwise be overlooked.
            </p>

            <p className="ul-section-descr" style={paragraphStyle}>
              We partner with people who not only need genuine assistance, but
              who already have great ideas and strategies to create change. In
              this way, we can offer the most effective support, ensuring our
              recipient are able to deliver their services to the community in
              the best way possible.
            </p>

            <div
              style={{
                height: "4px",
                width: "clamp(100px, 15vw, 200px)",
                background: `linear-gradient(90deg, ${gold}, #faa019)`,
                borderRadius: "999px",
              }}
            />
          </div>
        </div>

        <div style={sectionStyle}>
          <h2 className="ul-section-title" style={titleStyle}>
            How it Works?
          </h2>

          <p className="ul-section-descr" style={paragraphStyle}>
            NAMA Foundation provides charity grants to eligible applicants. Once
            accepted as an eligible applicant, we will work closely with you and
            your organization to understand exactly what is needed, so we can
            ensure you receive the best quality outcomes.
          </p>
        </div>

        <div style={sectionStyle}>
          <h2 className="ul-section-title" style={titleStyle}>
            Our Areas of Focus
          </h2>

          <p
            className="ul-section-descr"
            style={{
              ...paragraphStyle,
              marginBottom: "clamp(25px, 2.5vw, 40px)",
            }}
          >
            Your great ideas should support our areas of focus listed below;
          </p>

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
                fontWeight: 700,
                color: navy,
                fontFamily: "var(--font-quicksand)",
              }}
            >
              Education
            </span>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2"
            style={{
              gap: "clamp(18px, 2vw, 30px)",
            }}
          >
            {educationFocus.map((item, index) => (
              <div key={index} style={numberItemStyle}>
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
                  {index + 1}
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

        <div style={sectionStyle}>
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
            <h2 className="ul-section-title" style={{ ...titleStyle, margin: 0 }}>
              Third Sector
            </h2>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "clamp(18px, 2vw, 28px)",
            }}
          >
            {thirdSector.map((item, index) => (
              <div key={index} style={numberItemStyle}>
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
{index + 1}                </span>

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

        <div style={sectionStyle}>
          <h2 className="ul-section-title" style={titleStyle}>
            Eligibility Criteria
          </h2>

          <p
            className="ul-section-descr"
            style={{
              ...paragraphStyle,
              marginBottom: "clamp(20px, 2vw, 30px)",
            }}
          >
            To be eligible for our grants, applicants must fit the following
            criteria:
          </p>

          <ul
            style={{
              listStyle: "none",
              paddingLeft: 0,
              marginBottom: "clamp(25px, 2.5vw, 40px)",
            }}
          >
            {[
              "Must be a registered organisation (NGO/NPO/Civil Society)",
              "Applicants must be based in our 3 countries of focus,",
            ].map((item, index) => (
              <li
                key={index}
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
                <span style={paragraphStyle}>{item}</span>
              </li>
            ))}
          </ul>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "clamp(15px, 1.5vw, 25px)",
            }}
          >
            {countries.map((country, index) => (
              <div key={index} style={numberItemStyle}>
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
{index + 1}                </span>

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

        <div style={sectionStyle}>
          <h2 className="ul-section-title" style={titleStyle}>
            Disclaimer
          </h2>

          <p className="ul-section-descr" style={paragraphStyle}>
            NAMA FOUNDATION reserves the rights to review the value of awards at
            any time (and if such changes are made, the value of grant will be
            changed and the effective date will be informed to the successful
            application).
          </p>
        </div>

        <div
          style={{
            maxWidth: "clamp(700px, 75vw, 1000px)",
            margin: "0 auto",
          }}
        >
          <h2 className="ul-section-title" style={titleStyle}>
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
              <span style={paragraphStyle}>
                All applications should be made ONLINE through NAMA FOUNDATION
              </span>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}