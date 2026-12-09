export default function CeoMessage() {
  return (
    <section className="ul-about ul-section-spacing pt-0">
      <div className="ul-container">
        <div className="row ul-bs-row align-items-center">
          {/* IMAGE — left on desktop, top on mobile */}
          <div className="col-lg-5">
            {/* Reuse the themed image frame/border */}
            <div className="ul-team-member">
              <div className="ul-team-member-img">
                <img src="/img/ceo.jpg" alt="Team Member Image" />
                <div className="ul-team-member-socials">
                <a href="https://www.linkedin.com/in/saleh-bazead-36957a178/" target="_blank" rel="noopener noreferrer"> 
                <i className="flaticon-linkedin-big-logo"></i>
                  </a>
                </div>
              </div>
              <div className="ul-team-member-info">
                <h3 className="ul-team-member-name">
                  <a>Dr. Saleh Mubarak Bazead</a>
                </h3>
                <p className="ul-team-member-designation">Chief Executive Officer, NAMA Foundation</p>
              </div>
            </div>
          </div>

          {/* TEXT */}
          <div className="col-lg-7 pt-5">
            <div className="wow animate__fadeInUp">
              <span className="ul-section-sub-title">CEO Message</span>
              <h2 className="ul-section-title">Welcome to the digital home of NAMA Foundation!</h2>

              <div className="ul-ceo-quote pt-2">
                <p  ><strong>بِسْــــــــــــــــــمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ</strong></p>
                <p  ><strong>السَّلاَمُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ</strong></p>

                <p>
                  As we navigate an era defined by rapid transformation, the landscape of development and 
                  philanthropy is shifting beneath our feet. At NAMA, we recognize that staying still is 
                  not an option. To remain impactful, we must not only keep pace with the breakneck speed 
                  of technology but actively harness it to amplify our reach.
                </p>

                <p>
                  Establishing a robust and innovative cyber presence is no longer a luxury, it is a strategic necessity for the modern age.
                </p>

                <p>
                  For the NAMA Foundation, technology is more than just a set of tools; it is
                  the ultimate enabler. It allows us to:
                

                <ul className="nama-tech-list">
                  <li>
                    Scale our impact by reaching beneficiaries in the furthest corners of the
                    globe.
                  </li>
                  <li>
                    Enhance transparency through data-driven reporting and real-time updates.
                  </li>
                  <li>
                    Streamline our services to ensure our resources are deployed with maximum
                    efficiency and minimal delay.
                  </li>
                </ul>
                </p>

                <p>
                  You may notice a new feel and seamless navigation to our website. We have redesigned 
                  this platform with you, our partners, stakeholders, and beneficiaries in mind. This 
                  upgrade is not just aesthetic; we have integrated advanced features to serve you better: 
                  <ul className="nama-tech-list">
                  <li>
                    AI Chatbot Assistant to provide instant support, we have launched an intelligent AI chatbot 
                  capable of answering your queries, guiding you through grant applications, and providing 
                  information about our global initiatives 24/7. 
                  </li>
                  <li>
                    Enhanced Connectivity to a more intuitive interface that makes engaging with our mission 
                  easier than ever before.
                  </li>
                  </ul>
                </p>

                <p>
                  This launch is just the beginning. We are committed to a journey of continuous improvement, 
                  and we will be constantly upgrading our online services to meet the evolving needs of the communities we serve.
                </p>

                  <p>
                  We invite you to explore our new digital space and join us as we leverage the power of innovation to build a better, more sustainable future.
                </p>
                
              </div>
            </div>
          </div>
        </div>
      </div>      
    </section>
  );
}
