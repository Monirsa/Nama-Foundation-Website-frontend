import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap } from "@fortawesome/free-solid-svg-icons";
import { faSchool } from "@fortawesome/free-solid-svg-icons";
import { faUsers } from "@fortawesome/free-solid-svg-icons";
import { faSeedling } from "@fortawesome/free-solid-svg-icons";

// import { faSchool } from "@fortawesome/free-solid-svg-icons";
// import { faGraduationCap } from "@fortawesome/free-brands-svg-icons";

export default function Stats() {
  return (
    <>
          <div className="ul-stats ul-section-spacing">
            <div className="ul-container">
              <div className="ul-stats-wrapper wow animate__fadeInUp">
                <div className="ul-section-heading-center align-items-center wow animate__fadeInUp">
                  <div className="center">
                    <h2 className="ul-section-title text-white">
                      The Number That Counts
                    </h2>
                    <p className="ul-banner-descr text-white">
                      NAMA Foundation is a dedicated nonprofit organization
                      established to provide support and assistance to individuals
                      and communities in need. Our mission is to offer a lifeline
                      through educational programs and community development
                      projects.
                    </p>
                  </div>
                </div>
    
                <div className="row g-4 row-cols-1 row-cols-md-4">
                  <div className="col">
                    <div className="ul-stats-item">
                      <FontAwesomeIcon
                        icon={faSchool}
                        size="3x"
                        style={{ marginBottom: "10px" }}
                      />
    
                      <span className="number">110,000+</span>
                      <span className="txt">school Children</span>
                    </div>
                  </div>
    
                  <div className="col ">
                    <div className="ul-stats-item">
                      <FontAwesomeIcon
                        icon={faGraduationCap}
                        size="3x"
                        style={{ marginBottom: "10px" }}
                      />
                      <span className="number">7,250+</span>
                      <span className="txt">University Student </span>
                    </div>
                  </div>
    
                  <div className="col">
                    <div className="ul-stats-item">
                      <FontAwesomeIcon
                        icon={faUsers}
                        size="3x"
                        style={{ marginBottom: "10px" }}
                      />
                      <span className="number">6,100+</span>
                      <span className="txt">School Employees</span>
                    </div>
                  </div>
    
                  <div className="col ">
                    <div className="ul-stats-item">
                      <FontAwesomeIcon icon={faSeedling} size="2x" />
                      <span className="number">750+</span>
                      <span className="txt">Communtiy Youth Projects</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      
  );
}
