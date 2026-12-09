import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap } from "@fortawesome/free-solid-svg-icons";
import { faSchool } from "@fortawesome/free-solid-svg-icons";
import { faUsers } from "@fortawesome/free-solid-svg-icons";
import { faSeedling } from "@fortawesome/free-solid-svg-icons";

export default function Roots() {
  return (
    <main>
      <section class="ul-breadcrumb ul-section-spacing">
        <div class="ul-container">
          <h2 class="ul-breadcrumb-title">FinPro</h2>
          <ul class="ul-breadcrumb-nav">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <span class="separator">
                <i class="flaticon-right"></i>
              </span>
            </li>
            <li>
              <a href="/education-sector">Third Sector</a>
            </li>
            <li>
              <span class="separator">
                <i class="flaticon-right"></i>
              </span>
            </li>
            <li>FinPro</li>
          </ul>
        </div>
      </section>
      <section className="ul-about ul-section-spacing wow animate__fadeInUp">
        <div className="ul-container">
          <div className="row row-cols-md-2 row-cols-1 align-items-center gy-4 ul-about-row">
            <div className="col">
<div className="ul-about-imgs program-logo-imgs">
               <div className="img-wrapper program-logo-wrapper">
                  <img
                    src="/img/third-3.png"
                    alt="Image"
                  />
                </div>
              </div>
            </div>

            {/* <!-- txt --> */}
            <div className="col">
              <div className="ul-about-txt">
                <span className="ul-section-sub-title ul-section-sub-title--2">
                  Financial Sustainability
                </span>
                <h2 className="ul-section-title">
                  Toward World-class Accountability
                </h2>
                <p className="ul-section-descr ">
                Financial Management (FinPro) is an organizational capacity building project developed to help NAMA selected 
                CSOs manage their finances according to standard best practices. The approach of FinPro is to develop volunteers
                from NAMA partners/NICE who come from financial backgrounds into experts in CSO financial management through 
                specialized capacity-building programs. This capacity building will be developed and delivered by qualified and 
                experienced service providers. Once the volunteers have completed their financial management capacity-building journey, 
                they will become associates of NICE. NICE will assign them tasks to consult and coordinate financial management best practices 
                within NAMA’s selected CSOs, helping to establish strong financial systems and standards in these organizations.
                </p>

              </div>
            </div>
          </div>
        </div>

        {/* <!-- vector --> */}
        <div className="ul-about-vectors mt-5">

        </div>
        <div className="ul-stats ul-section-spacing py-5">
          <div className="ul-container">
            <div className="ul-stats-wrapper wow animate__fadeInUp text-center">
              <div className="ul-section-heading-center wow animate__fadeInUp">
                <h2 className="ul-section-title">Beneficiaries</h2>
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
                    <span className="number">15</span>
                    <span className="txt">CSO's</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
