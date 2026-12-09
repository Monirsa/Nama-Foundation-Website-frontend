import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsers,
  faRobot,
  faGraduationCap,
  faComments,
  faCalendarDays,
  faClock,
  faLocationDot,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";

export default function NAMAForum() {
  const eventDetails = [
    {
      title: "Date",
      text: "18 December 2025",
      icon: faCalendarDays,
    },
    {
      title: "Time",
      text: "10:00 AM - 1:00 PM",
      icon: faClock,
    },
    {
      title: "Location",
      text: "NAMA Foundation, Kuala Lumpur",
      icon: faLocationDot,
    },
    {
      title: "Partner",
      text: "Education Malaysia Global Services",
      icon: faHandshake,
    },
  ];

  const highlights = [
    {
      number: "62",
      text: "Attendees",
      icon: faUsers,
    },
    {
      number: "AI",
      text: "Career Focus",
      icon: faRobot,
    },
    {
      number: "3",
      text: "Speakers",
      icon: faGraduationCap,
    },
    {
      number: "Q&A",
      text: "Interactive Session",
      icon: faComments,
    },
  ];

  const speakers = [
    {
      name: "Kamarul Dato’ Marzuki",
      role: "Associate Director, National Sales & Strategic Partnership, PERSOLKELLY.",
      label: "Human Resource",
    },
    {
      name: "Dr. Frank Xavier Arokiasamy",
      role: "Principal Trainer and Consultant, F A Rock Global.",
      label: "Education & Training",
    },
    {
      name: "Kelvin Simon",
      role: "Technology professional focused on project management, cybersecurity, cloud technology, and workplace communication.",
      label: "Technology",
    },
  ];

  return (
    <main>
      {/* Breadcrumb */}
      <section
        className="ul-breadcrumb ul-section-spacing"
        style={{
          background: "#1d4e89",
          paddingTop: "170px",
          paddingBottom: "120px",
        }}
      >
        <div className="ul-container">
          <h2
            className="ul-breadcrumb-title"
            style={{
              marginTop: "45px",
              lineHeight: "1.15",
            }}
          >
            You + AI: Thriving as a Hybrid Professional
          </h2>

          <ul className="ul-breadcrumb-nav" style={{ marginTop: "25px" }}>
            <li>
              <a href="/">Home</a>
            </li>

            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>

            <li>
              <a href="/education-sector">Education Sector</a>
            </li>

            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>

            <li>NAMA Forum</li>
          </ul>
        </div>
      </section>

      {/* About Section */}
      <section
        className="ul-about wow animate__fadeInUp bg-white"
        style={{
          paddingTop: "120px",
          paddingBottom: "60px",
        }}
      >
        <div className="ul-container">
          <div className="row row-cols-md-2 row-cols-1 align-items-center gy-5 gx-5 ul-about-row">
            <div className="col">
              <div className="ul-about-imgs program-logo-imgs">
               <div className="img-wrapper program-logo-wrapper">
                  <img
                    src="/img/service-54.jpg"
                    alt="NAMA Forum"
                    style={{
                      borderRadius: "24px",
                      boxShadow: "0 18px 45px rgba(0,0,0,0.12)",
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="col">
              <div className="ul-about-txt" style={{ paddingLeft: "25px" }}>
                <span className="ul-section-sub-title ul-section-sub-title--2">
                  Malaysia Initiative
                </span>

                <h2 className="ul-section-title">
                  Engaging Youth in Meaningful Dialogue
                </h2>

                <p className="ul-section-descr">
                  NAMA Forum is a platform that brings together students, young
                  professionals, industry practitioners, and thought leaders to
                  discuss social challenges, future-ready skills, and career
                  development through facilitated talks, forums, and workshops.
                </p>

                <p className="ul-section-descr">
                  The NAMA Forum 2025, held in collaboration with Education
                  Malaysia Global Services, focused on the theme “You + AI:
                  Thriving as a Hybrid Professional in an Algorithm-Driven Job
                  Market.” The forum explored how artificial intelligence is
                  shaping hiring practices, career pathways, and professional
                  success in today’s digital economy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Details */}
      <section
        className="bg-white"
        style={{
          paddingTop: "40px",
          paddingBottom: "80px",
        }}
      >
        <div className="ul-container">
          <div className="row gy-4">
            {eventDetails.map((item, index) => (
              <div className="col-lg-3 col-md-6" key={index}>
                <div
                  style={{
                    height: "100%",
                    background: "#f8f8f8",
                    borderRadius: "22px",
                    padding: "28px 25px",
                    boxShadow: "0 12px 35px rgba(0,0,0,0.06)",
                    border: "1px solid rgba(29,78,137,0.08)",
                  }}
                >
                  <div
                    style={{
                      width: "54px",
                      height: "54px",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #d4af37, #f5d76e)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      fontSize: "22px",
                      marginBottom: "18px",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                    }}
                  >
                    <FontAwesomeIcon icon={item.icon} />
                  </div>

                  <h5
                    style={{
                      marginBottom: "8px",
                      color: "#1d4e89",
                      fontWeight: "700",
                    }}
                  >
                    {item.title}
                  </h5>

                  <p
                    style={{
                      marginBottom: 0,
                      lineHeight: "1.6",
                      color: "#222",
                    }}
                  >
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section
        className="ul-stats"
        style={{
          marginTop: "0",
          paddingTop: "110px",
          paddingBottom: "140px",
        }}
      >
        <div className="ul-container">
          <div className="ul-stats-wrapper wow animate__fadeInUp text-center">
            <div
              className="ul-section-heading-center wow animate__fadeInUp"
              style={{ marginBottom: "70px" }}
            >
              <h2 className="ul-section-title">Forum Highlights</h2>
            </div>

            <div className="row row-cols-1 row-cols-md-4 justify-content-center gy-5">
              {highlights.map((item, index) => (
                <div className="col d-flex justify-content-center" key={index}>
                  <div className="ul-stats-item">
                    <FontAwesomeIcon
                      icon={item.icon}
                      size="3x"
                      style={{ marginBottom: 10 }}
                    />

                    <span className="number">{item.number}</span>
                    <span className="txt">{item.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Forum Focus Section */}
      <section
        style={{
          background: "#fff",
          paddingTop: "110px",
          paddingBottom: "110px",
        }}
      >
        <div className="ul-container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-5">
              <span className="ul-section-sub-title ul-section-sub-title--2">
                Forum Focus
              </span>

              <h2 className="ul-section-title">
                Preparing Youth for an AI-Driven Job Market
              </h2>
            </div>

            <div className="col-lg-7">
              <p
                style={{
                  fontSize: "18px",
                  lineHeight: "1.9",
                  color: "#444",
                  marginBottom: "22px",
                }}
              >
                The forum addressed how AI is transforming hiring practices,
                career pathways, and workplace expectations. Participants gained
                insights into how algorithms influence talent selection and how
                young professionals can position themselves strategically in an
                increasingly automated job market.
              </p>

              <p
                style={{
                  fontSize: "18px",
                  lineHeight: "1.9",
                  color: "#444",
                  marginBottom: 0,
                }}
              >
                Through expert sharing and interactive discussions, attendees
                explored the idea of becoming hybrid professionals who combine
                human capabilities such as critical thinking, adaptability, and
                ethical judgment with digital competence and algorithmic
                literacy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Speakers Section */}
      <section
        style={{
          background: "#f4f4f4",
          paddingTop: "95px",
          paddingBottom: "115px",
        }}
      >
        <div className="ul-container">
          <div
            className="text-center"
            style={{
              maxWidth: "920px",
              margin: "0 auto 60px",
            }}
          >
            <span
              className="ul-section-sub-title ul-section-sub-title--2"
              style={{
                display: "inline-block",
                marginBottom: "15px",
                color: "#d4af37",
                fontWeight: "700",
                letterSpacing: "0.6px",
              }}
            >
              Featured Speakers
            </span>

            <h2
              className="ul-section-title"
              style={{
                maxWidth: "760px",
                margin: "0 auto",
                lineHeight: "1.15",
                color: "#1d2460",
              }}
            >
              Industry and Education Experts
            </h2>

            <p
              style={{
                maxWidth: "780px",
                margin: "22px auto 0",
                color: "#555",
                lineHeight: "1.8",
                fontSize: "17px",
              }}
            >
              Experienced speakers from human resources, education, technology,
              and professional development shared practical insights on career
              readiness in an AI-driven job market.
            </p>
          </div>

          <div className="row row-cols-1 row-cols-md-3 gy-4">
            {speakers.map((speaker, index) => (
              <div className="col" key={index}>
                <div
                  className="bg-white h-100"
                  style={{
                    borderRadius: "24px",
                    padding: "34px 30px",
                    boxShadow: "0 14px 40px rgba(0,0,0,0.07)",
                    border: "1px solid rgba(0,0,0,0.04)",
                  }}
                >
                  <div
                    style={{
                      width: "62px",
                      height: "62px",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #d4af37, #f5d76e)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      fontSize: "24px",
                      fontWeight: "700",
                      marginBottom: "22px",
                    }}
                  >
                    {speaker.name.charAt(0)}
                  </div>

                  <span
                    style={{
                      display: "inline-block",
                      color: "#d4af37",
                      fontWeight: "700",
                      fontSize: "14px",
                      marginBottom: "12px",
                    }}
                  >
                    {speaker.label}
                  </span>

                  <h4
                    style={{
                      color: "#1d2460",
                      fontWeight: "800",
                      marginBottom: "14px",
                      lineHeight: "1.3",
                    }}
                  >
                    {speaker.name}
                  </h4>

                  <p
                    style={{
                      marginBottom: 0,
                      color: "#333",
                      lineHeight: "1.8",
                    }}
                  >
                    {speaker.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Space */}
      <div
        style={{
          height: "100px",
          background: "#f4f4f4",
        }}
      ></div>
    </main>
  );
}