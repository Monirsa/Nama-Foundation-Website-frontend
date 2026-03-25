export function TeamMember() {
  const memberCardStyle = {
    height: "100%",
    display: "flex",
    flexDirection: "column",
  };

  const memberImageStyle = {
    width: "100%",
    height: "320px",
    objectFit: "cover",
    display: "block",
  };

  const memberInfoStyle = {
    minHeight: "110px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "18px 14px",
    textAlign: "center",
  };

  const memberNameStyle = {
    marginBottom: "8px",
    lineHeight: "1.35",
    wordBreak: "break-word",
  };

  const memberDesignationStyle = {
    marginBottom: 0,
    lineHeight: "1.5",
    wordBreak: "break-word",
  };

  return (
    <section className="ul-team ul-inner-team ul-section-spacing">
      <div className="ul-container">
        <div
          className="row row-cols-md-5 row-cols-sm-3 row-cols-2 row-cols-xxs-1 ul-team-row justify-content-center mb-5"
          style={{ rowGap: "24px" }}
        >
          <div className="col">
            <div className="ul-team-member" style={memberCardStyle}>
              <div className="ul-team-member-img">
                <img
                  src="/img/team/Dr.-Saleh-Mubarak-Bazead.jpg"
                  alt="Team Member Image"
                  style={memberImageStyle}
                />
              </div>
              <div className="ul-team-member-info" style={memberInfoStyle}>
                <h3 className="ul-team-member-name" style={memberNameStyle}>
                  <a href="team-details.html">Dr. Saleh Mubarak Bazead</a>
                </h3>
                <p
                  className="ul-team-member-designation"
                  style={memberDesignationStyle}
                >
                  Chief Executive Officer
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="row row-cols-md-5 row-cols-sm-3 row-cols-2 row-cols-xxs-1 ul-team-row justify-content-center mt-5"
          style={{ rowGap: "24px" }}
        >
          <div className="col">
            <div className="ul-team-member" style={memberCardStyle}>
              <div className="ul-team-member-img">
                <img
                  src="/img/team/Md-Ghani-Ibrahim.jpg"
                  alt="Team Member Image"
                  style={memberImageStyle}
                />
              </div>
              <div className="ul-team-member-info" style={memberInfoStyle}>
                <h3 className="ul-team-member-name" style={memberNameStyle}>
                  <a href="team-details.html">Md Ghani Ibrahim</a>
                </h3>
                <p
                  className="ul-team-member-designation"
                  style={memberDesignationStyle}
                >
                  Head of Partnership & Public Relations
                </p>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="ul-team-member" style={memberCardStyle}>
              <div className="ul-team-member-img">
                <img
                  src="/img/team/Mohammed-Abdulhakim.jpg"
                  alt="Team Member Image"
                  style={memberImageStyle}
                />
              </div>
              <div className="ul-team-member-info" style={memberInfoStyle}>
                <h3 className="ul-team-member-name" style={memberNameStyle}>
                  <a href="team-details.html">Mohammed Abdulhakim</a>
                </h3>
                <p
                  className="ul-team-member-designation"
                  style={memberDesignationStyle}
                >
                  Head of Planning, Development and Studies Department
                </p>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="ul-team-member" style={memberCardStyle}>
              <div className="ul-team-member-img">
                <img
                  src="/img/team/Izatul-Noorhafizah-Hazali.jpg"
                  alt="Team Member Image"
                  style={memberImageStyle}
                />
              </div>
              <div className="ul-team-member-info" style={memberInfoStyle}>
                <h3 className="ul-team-member-name" style={memberNameStyle}>
                  <a href="team-details.html">Izatul Noorhafizah Hazali</a>
                </h3>
                <p
                  className="ul-team-member-designation"
                  style={memberDesignationStyle}
                >
                  Head of Support Service
                </p>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="ul-team-member" style={memberCardStyle}>
              <div className="ul-team-member-img">
                <img
                  src="/img/team/Zulhilmi-Mohamed-Kassim.jpg"
                  alt="Team Member Image"
                  style={memberImageStyle}
                />
              </div>
              <div className="ul-team-member-info" style={memberInfoStyle}>
                <h3 className="ul-team-member-name" style={memberNameStyle}>
                  <a href="team-details.html">Zulhilmi Mohamed Kassim</a>
                </h3>
                <p
                  className="ul-team-member-designation"
                  style={memberDesignationStyle}
                >
                  Head of Program
                </p>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="ul-team-member" style={memberCardStyle}>
              <div className="ul-team-member-img">
                <img
                  src="/img/team/Wan-Syafiqah-Wan-Badaruddin.jpg"
                  alt="Team Member Image"
                  style={memberImageStyle}
                />
              </div>
              <div className="ul-team-member-info" style={memberInfoStyle}>
                <h3 className="ul-team-member-name" style={memberNameStyle}>
                  <a href="team-details.html">Wan Syafiqah Wan Badaruddin</a>
                </h3>
                <p
                  className="ul-team-member-designation"
                  style={memberDesignationStyle}
                >
                  Secretary to CEO
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="row row-cols-md-5 row-cols-sm-3 row-cols-2 row-cols-xxs-1 ul-team-row justify-content-center mt-5"
          style={{ rowGap: "24px" }}
        >
          <div className="col">
            <div className="ul-team-member" style={memberCardStyle}>
              <div className="ul-team-member-img">
                <img
                  src="/img/team/Norsaidah-Hamid-Ali.jpg"
                  alt="Team Member Image"
                  style={memberImageStyle}
                />
              </div>
              <div className="ul-team-member-info" style={memberInfoStyle}>
                <h3 className="ul-team-member-name" style={memberNameStyle}>
                  <a href="team-details.html">Norsaidah Hamid Ali</a>
                </h3>
                <p
                  className="ul-team-member-designation"
                  style={memberDesignationStyle}
                >
                  Accountant
                </p>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="ul-team-member" style={memberCardStyle}>
              <div className="ul-team-member-img">
                <img
                  src="/img/team/Firkah-Jenal.jpg"
                  alt="Team Member Image"
                  style={memberImageStyle}
                />
              </div>
              <div className="ul-team-member-info" style={memberInfoStyle}>
                <h3 className="ul-team-member-name" style={memberNameStyle}>
                  <a href="team-details.html">Firkah Jenal</a>
                </h3>
                <p
                  className="ul-team-member-designation"
                  style={memberDesignationStyle}
                >
                  Program Executive
                </p>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="ul-team-member" style={memberCardStyle}>
              <div className="ul-team-member-img">
                <img
                  src="/img/team/Suraya-Izzati.jpg"
                  alt="Team Member Image"
                  style={memberImageStyle}
                />
              </div>
              <div className="ul-team-member-info" style={memberInfoStyle}>
                <h3 className="ul-team-member-name" style={memberNameStyle}>
                  <a href="team-details.html">Suraya Izzati</a>
                </h3>
                <p
                  className="ul-team-member-designation"
                  style={memberDesignationStyle}
                >
                  Monitoring and Evaluation Executive
                </p>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="ul-team-member" style={memberCardStyle}>
              <div className="ul-team-member-img">
                <img
                  src="/img/team/Ahmad-Nursyahir-Ahmad-Tajudin.jpg"
                  alt="Team Member Image"
                  style={memberImageStyle}
                />
              </div>
              <div className="ul-team-member-info" style={memberInfoStyle}>
                <h3 className="ul-team-member-name" style={memberNameStyle}>
                  <a href="team-details.html">
                    Ahmad Nursyahir Ahmad Tajudin
                  </a>
                </h3>
                <p
                  className="ul-team-member-designation"
                  style={memberDesignationStyle}
                >
                  Program Executive
                </p>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="ul-team-member" style={memberCardStyle}>
              <div className="ul-team-member-img">
                <img
                  src="/img/team/Meor-Muhd-Zulhilmi.jpg"
                  alt="Team Member Image"
                  style={memberImageStyle}
                />
              </div>
              <div className="ul-team-member-info" style={memberInfoStyle}>
                <h3 className="ul-team-member-name" style={memberNameStyle}>
                  <a href="team-details.html">Meor Muhd Zulhilmi</a>
                </h3>
                <p
                  className="ul-team-member-designation"
                  style={memberDesignationStyle}
                >
                  Admin & Procurement Executive
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="row row-cols-md-5 row-cols-sm-3 row-cols-2 row-cols-xxs-1 ul-team-row justify-content-center mt-5"
          style={{ rowGap: "24px" }}
        >
          <div className="col">
            <div className="ul-team-member" style={memberCardStyle}>
              <div className="ul-team-member-img">
                <img
                  src="/img/team/Mohd-Shahrul-Amizi.jpg"
                  alt="Team Member Image"
                  style={memberImageStyle}
                />
              </div>
              <div className="ul-team-member-info" style={memberInfoStyle}>
                <h3 className="ul-team-member-name" style={memberNameStyle}>
                  <a href="team-details.html">Mohd Shahrul Amizi</a>
                </h3>
                <p
                  className="ul-team-member-designation"
                  style={memberDesignationStyle}
                >
                  Creative Media
                </p>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="ul-team-member" style={memberCardStyle}>
              <div className="ul-team-member-img">
                <img
                  src="/img/team/Syahrul-Ezman.jpg"
                  alt="Team Member Image"
                  style={memberImageStyle}
                />
              </div>
              <div className="ul-team-member-info" style={memberInfoStyle}>
                <h3 className="ul-team-member-name" style={memberNameStyle}>
                  <a href="team-details.html">Syahrul Ezman</a>
                </h3>
                <p
                  className="ul-team-member-designation"
                  style={memberDesignationStyle}
                >
                  IT Executive
                </p>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="ul-team-member" style={memberCardStyle}>
              <div className="ul-team-member-img">
                <img
                  src="/img/team/Adi-Syazni.jpg"
                  alt="Team Member Image"
                  style={memberImageStyle}
                />
              </div>
              <div className="ul-team-member-info" style={memberInfoStyle}>
                <h3 className="ul-team-member-name" style={memberNameStyle}>
                  <a href="team-details.html">Adi Syazni</a>
                </h3>
                <p
                  className="ul-team-member-designation"
                  style={memberDesignationStyle}
                >
                  Performance Measurement Executive
                </p>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="ul-team-member" style={memberCardStyle}>
              <div className="ul-team-member-img">
                <img
                  src="/img/team/Sayyed-Zayd-Almahdaly.jpg"
                  alt="Team Member Image"
                  style={memberImageStyle}
                />
              </div>
              <div className="ul-team-member-info" style={memberInfoStyle}>
                <h3 className="ul-team-member-name" style={memberNameStyle}>
                  <a href="team-details.html">Sayyed Zayd Almahdaly</a>
                </h3>
                <p
                  className="ul-team-member-designation"
                  style={memberDesignationStyle}
                >
                  Partnership Executive
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}