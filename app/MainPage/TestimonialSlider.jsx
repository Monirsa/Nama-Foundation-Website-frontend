// components/TestimonialSlider.js
"use client";

import { useEffect, useRef } from "react";
import SwiperManager from "../js/SwiperManager";

const TestimonialSlider = () => {
  const paginationRef = useRef(null);

  const swiperConfigs = [
    {
      selector: ".ul-testimonial-slider",
      options: {
        slidesPerView: 1,
        loop: true,
        autoplay: {
          delay: 5000,
          disableOnInteraction: false,
        },
        spaceBetween: 15,
        pagination: {
          el: paginationRef.current,
          clickable: true,
        },
        breakpoints: {
          768: {
            slidesPerView: 1,
          },
          992: {
            spaceBetween: 20,
            slidesPerView: 3,
          },
          1200: {
            spaceBetween: 20,
            slidesPerView: 3,
          },
          1680: {
            slidesPerView: 4,
            spaceBetween: 26,
          },
          1700: {
            slidesPerView: 4,
            spaceBetween: 30,
          },
          2000: {
            slidesPerView: 4,
            spaceBetween: 30,
          },
        },
      },
    },
  ];

  // Update config with ref after component mounts
  useEffect(() => {
    if (paginationRef.current) {
      swiperConfigs[0].options.pagination.el = paginationRef.current;
    }
  }, []);

  return (
    <section className="ul-testimonial ul-section-spacing">
      <div className="ul-testimonial-container">
        <div className="ul-section-heading text-center">
          <div className="ul-tes">
            <span className="ul-section-sub-title">Testimonials</span>
            <h2 className="ul-section-title">
              What They Are Talking About Charities
            </h2>
          </div>
        </div>

        <div className="ul-testimonial-slider swiper">
          <div className="swiper-wrapper">
            {/* Slide 1 */}
            <div className="swiper-slide">
              <div className="ul-review">
                <p className="ul-review-descr">
                  In 2023, we had the opportunity to participate in the
                  FINMANAGE new financial management system.
                </p>
                <div className="ul-review-bottom">
                  <div className="ul-review-reviewer">
                    <div className="reviewer-image">
                      <img src="/img/member-1.jpg" alt="Esther Howard" />
                    </div>
                    <div>
                      <h3 className="reviewer-name">Salem Abdullah</h3>
                      <span className="reviewer-role">
                        Program Manager of Education Aid International
                      </span>
                    </div>
                  </div>
                  <div className="ul-review-icon">
                    <i className="flaticon-left"></i>
                  </div>
                </div>
              </div>
            </div>{" "}
            <div className="swiper-slide">
              <div className="ul-review">
                <p className="ul-review-descr">
                  Working with the NAMA Foundation through Education Aid
                  International has been an exceptional experience. Their
                  commitment to empowering communities through education and
                  capacity-building initiatives aligns perfectly with our
                  mission. Their support has advanced our EduQard program,
                  providing students with financial assistance to pursue their
                  educational goals. The NAMA Foundation's professionalism,
                  dedication, and collaborative spirit have made our partnership
                  seamless and rewarding.
                </p>
                <div className="ul-review-bottom">
                  <div className="ul-review-reviewer">
                    <div className="reviewer-image">
                      <img src="/img/member-1.jpg" alt="Esther Howard" />
                    </div>
                    <div>
                      <h3 className="reviewer-name">Fathan Mubina</h3>
                      <span className="reviewer-role">
                        NAMA Fund Indonesia coordinator of Rumah Kepemimpinan
                      </span>
                    </div>
                  </div>
                  <div className="ul-review-icon">
                    <i className="flaticon-left"></i>
                  </div>
                </div>
              </div>
            </div>
            {/* Slide 2 */}
            <div className="swiper-slide">
              <div className="ul-review">
                <p className="ul-review-descr">
                This program really helped me in improving the
                  quality of my education. This program challenges me to
                  maximize my potential and give my best to Nama Foundation
                  because I feel that Nama Foundation has given its best to
                  every awardee. The programs provided also always make me
                  appreciate myself in my struggle and don't forget to continue
                  sharing with others. I really hope that one day I can visit
                  the Nama Foundation office directly.
                </p>
                <div className="ul-review-bottom">
                  <div className="ul-review-reviewer">
                    <div className="reviewer-image">
                      <img src="/img/member-2.jpg" alt="Robert Fox" />
                    </div>
                    <div>
                      <h3 className="reviewer-name">Zahrana Aulia</h3>
                      <span className="reviewer-role">
                        Awardee of NAMA FUND INDONESIA
                      </span>
                    </div>
                  </div>
                  <div className="ul-review-icon">
                    <i className="flaticon-left"></i>
                  </div>
                </div>
              </div>
            </div>
            {/* Slide 3 */}
            <div className="swiper-slide">
              <div className="ul-review">
                <p className="ul-review-descr">
                  Praesent ut lacus a velit tincidunt aliquam a eget urna. Sed
                  ullamcorper tristique nisl at pharetra turpis accumsan et
                  etiam eu sollicitudin eros. In imperdiet accumsan.
                </p>
                <div className="ul-review-bottom">
                  <div className="ul-review-reviewer">
                    <div className="reviewer-image">
                      <img src="/img/member-3.jpg" alt="Jane Smith" />
                    </div>
                    <div>
                      <h3 className="reviewer-name">Jane Smith</h3>
                      <span className="reviewer-role">Nonprofit Director</span>
                    </div>
                  </div>
                  <div className="ul-review-icon">
                    <i className="flaticon-left"></i>
                  </div>
                </div>
              </div>
            </div>
            {/* Slide 4 */}
            <div className="swiper-slide">
              <div className="ul-review">
                <p className="ul-review-descr">
                  Praesent ut lacus a velit tincidunt aliquam a eget urna. Sed
                  ullamcorper tristique nisl at pharetra turpis accumsan et
                  etiam eu sollicitudin eros. In imperdiet accumsan.
                </p>
                <div className="ul-review-bottom">
                  <div className="ul-review-reviewer">
                    <div className="reviewer-image">
                      <img src="/img/member-4.jpg" alt="John Doe" />
                    </div>
                    <div>
                      <h3 className="reviewer-name">John Doe</h3>
                      <span className="reviewer-role">
                        Volunteer Coordinator
                      </span>
                    </div>
                  </div>
                  <div className="ul-review-icon">
                    <i className="flaticon-left"></i>
                  </div>
                </div>
              </div>
            </div>
            {/* Slide 5 */}
            <div className="swiper-slide">
              <div className="ul-review">
                <p className="ul-review-descr">
                  Praesent ut lacus a velit tincidunt aliquam a eget urna. Sed
                  ullamcorper tristique nisl at pharetra turpis accumsan et
                  etiam eu sollicitudin eros. In imperdiet accumsan.
                </p>
                <div className="ul-review-bottom">
                  <div className="ul-review-reviewer">
                    <div className="reviewer-image">
                      <img src="/img/member-1.jpg" alt="Sarah Johnson" />
                    </div>
                    <div>
                      <h3 className="reviewer-name">Sarah Johnson</h3>
                      <span className="reviewer-role">Web Designer</span>
                    </div>
                  </div>
                  <div className="ul-review-icon">
                    <i className="flaticon-left"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pagination container */}
        <div
          ref={paginationRef}
          className="ul-testimonial-slider-pagination"
        ></div>
      </div>

      {/* Initialize Swiper */}
      <SwiperManager configs={swiperConfigs} />
    </section>
  );
};

export default TestimonialSlider;
