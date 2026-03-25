"use client";

import { useEffect, useRef, useState } from "react";
import SwiperManager from "../js/SwiperManager";

const TestimonialSlider = () => {
  const paginationRef = useRef(null);
  const [expandedSlides, setExpandedSlides] = useState({});
  const [showReadMore, setShowReadMore] = useState({});
  const textRefs = useRef([]);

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

  useEffect(() => {
    if (paginationRef.current) {
      swiperConfigs[0].options.pagination.el = paginationRef.current;
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      const newShowReadMore = {};

      textRefs.current.forEach((el, index) => {
        if (!el) return;

        const computedStyle = window.getComputedStyle(el);

        let lineHeight = parseFloat(computedStyle.lineHeight);
        if (isNaN(lineHeight)) {
          lineHeight = parseFloat(computedStyle.fontSize) * 1.2;
        }

        const maxHeight = lineHeight * 8;

        newShowReadMore[index] = el.scrollHeight > maxHeight + 1;
      });

      setShowReadMore(newShowReadMore);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const toggleReadMore = (index) => {
    setExpandedSlides((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <section className="ul-testimonial ul-section-spacing">
      <div className="ul-testimonial-container">
        <div className="ul-section-heading text-center">
          <div className="ul-tes">
            <span className="ul-section-sub-title">Testimonials</span>
            <h2 className="ul-section-title">
              What They Are Talking About Us
            </h2>
          </div>
        </div>

        <div className="ul-testimonial-slider swiper">
          <div className="swiper-wrapper">
            {/* Slide 1 */}
            <div className="swiper-slide">
              <div className="ul-review">
                <p
                  ref={(el) => (textRefs.current[0] = el)}
                  className={`ul-review-descr ${
                    expandedSlides[0] ? "expanded" : ""
                  }`}
                >
                  In 2023, we had the opportunity to participate in the
                  FINMANAGE new financial management system.
                </p>
                {showReadMore[0] && (
                  <span
                    className="read-more-btn"
                    onClick={() => toggleReadMore(0)}
                  >
                    {expandedSlides[0] ? "Read less" : "Read more"}
                  </span>
                )}
                <div className="ul-review-bottom">
                  <div className="ul-review-reviewer">
                    <div className="reviewer-image">
                      <img src="/img/Salem Abdullah.jpg" alt="Salem Abdullah" />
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
                <p
                  ref={(el) => (textRefs.current[1] = el)}
                  className={`ul-review-descr ${
                    expandedSlides[1] ? "expanded" : ""
                  }`}
                >
                  Working with the NAMA Foundation through Education Aid
                  International has been an exceptional experience. Their
                  commitment to empowering communities through education and
                  capacity-building initiatives aligns perfectly with our
                  mission. Their support has advanced our EduQard program,
                  providing students with financial assistance to pursue their
                  educational goals. The NAMA Foundation&apos;s professionalism,
                  dedication, and collaborative spirit have made our partnership
                  seamless and rewarding.
                </p>
                {showReadMore[1] && (
                  <span
                    className="read-more-btn"
                    onClick={() => toggleReadMore(1)}
                  >
                    {expandedSlides[1] ? "Read less" : "Read more"}
                  </span>
                )}
                <div className="ul-review-bottom">
                  <div className="ul-review-reviewer">
                    <div className="reviewer-image">
                      <img src="/img/Fathan Mubina.jpg" alt="Fathan Mubina" />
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
                <p
                  ref={(el) => (textRefs.current[2] = el)}
                  className={`ul-review-descr ${
                    expandedSlides[2] ? "expanded" : ""
                  }`}
                >
                  This program really helped me in improving the quality of my
                  education. This program challenges me to maximize my potential
                  and give my best to Nama Foundation because I feel that Nama
                  Foundation has given its best to every awardee. The programs
                  provided also always make me appreciate myself in my struggle
                  and don&apos;t forget to continue sharing with others. I really
                  hope that one day I can visit the Nama Foundation office
                  directly.
                </p>
                {showReadMore[2] && (
                  <span
                    className="read-more-btn"
                    onClick={() => toggleReadMore(2)}
                  >
                    {expandedSlides[2] ? "Read less" : "Read more"}
                  </span>
                )}
                <div className="ul-review-bottom">
                  <div className="ul-review-reviewer">
                    <div className="reviewer-image">
                      <img src="/img/Zahrana Aulia.jpeg" alt="Zahrana Aulia" />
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
                <p
                  ref={(el) => (textRefs.current[3] = el)}
                  className={`ul-review-descr ${
                    expandedSlides[3] ? "expanded" : ""
                  }`}
                >
                  Because Insan Mandiri is still in the development stage, we
                  are greatly helped by the educational facilities provided by
                  NAMA Foundation and NICE Indonesia. All the tools provided are
                  very useful and can be used directly in the learning process.
                </p>
                {showReadMore[3] && (
                  <span
                    className="read-more-btn"
                    onClick={() => toggleReadMore(3)}
                  >
                    {expandedSlides[3] ? "Read less" : "Read more"}
                  </span>
                )}
                <div className="ul-review-bottom">
                  <div className="ul-review-reviewer">
                    <div className="reviewer-image">
                      <img src="/img/Mrs Eliya.jpg" alt="Mrs Eliya" />
                    </div>
                    <div>
                      <h3 className="reviewer-name">Mrs Eliya</h3>
                      <span className="reviewer-role">
                        Principal of SMPIT Insan Mandiri Parung
                      </span>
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
                <p
                  ref={(el) => (textRefs.current[4] = el)}
                  className={`ul-review-descr ${
                    expandedSlides[4] ? "expanded" : ""
                  }`}
                >
                  The SNMS project is very useful and makes our school
                  administration work more effective and practical. This project
                  is even better if it is integrated with other educational
                  activities at school.
                </p>
                {showReadMore[4] && (
                  <span
                    className="read-more-btn"
                    onClick={() => toggleReadMore(4)}
                  >
                    {expandedSlides[4] ? "Read less" : "Read more"}
                  </span>
                )}
                <div className="ul-review-bottom">
                  <div className="ul-review-reviewer">
                    <div className="reviewer-image">
                      <img src="/img/Ustaz. Arief.jpg" alt="Ustaz. Arief" />
                    </div>
                    <div>
                      <h3 className="reviewer-name">Ustaz. Arief</h3>
                      <span className="reviewer-role">
                        Principal of SMPIT Darul Quran Mulia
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
                <p
                  ref={(el) => (textRefs.current[5] = el)}
                  className={`ul-review-descr ${
                    expandedSlides[5] ? "expanded" : ""
                  }`}
                >
                  Before NAMA Foundation&apos;s support, our school was in a
                  state of disrepair. The classrooms were overcrowded, the
                  furniture was old and broken, and the facilities were not up
                  to code. This made it difficult to provide our students with a
                  quality education. However, thanks to NAMA Foundation&apos;s
                  support, our school has been transformed. The classrooms have
                  been refurbished, the furniture has been replaced, and the
                  facilities have been upgraded. This has created a much more
                  conducive learning environment for our students. In addition
                  to the physical improvements, NAMA Foundation has also
                  provided our school with much-needed teaching and learning
                  materials. This includes textbooks, stationery, and
                  technology. These resources have been invaluable in helping us
                  to deliver our lessons effectively.
                </p>
                {showReadMore[5] && (
                  <span
                    className="read-more-btn"
                    onClick={() => toggleReadMore(5)}
                  >
                    {expandedSlides[5] ? "Read less" : "Read more"}
                  </span>
                )}
                <div className="ul-review-bottom">
                  <div className="ul-review-reviewer">
                    <div className="reviewer-image">
                      <img src="/img/Ibrahim.jpg" alt="Ibrahim" />
                    </div>
                    <div>
                      <h3 className="reviewer-name">Ibrahim</h3>
                      <span className="reviewer-role">
                        Head Master of Aswidiq Islamic
                      </span>
                    </div>
                  </div>
                  <div className="ul-review-icon">
                    <i className="flaticon-left"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* Slide 6 */}
            <div className="swiper-slide">
              <div className="ul-review">
                <p
                  ref={(el) => (textRefs.current[6] = el)}
                  className={`ul-review-descr ${
                    expandedSlides[6] ? "expanded" : ""
                  }`}
                >
                  As the leader of Kalam Education Foundation, I found the CSO
                  Lead Training and Mentoring program to be invaluable. The
                  program provided me with the tools and resources I needed to
                  develop a comprehensive organizational development plan and
                  individual development plan for my staff. With the support of
                  the program mentors, I was able to effectively implement these
                  plans, resulting in significant improvements in our
                  organization&apos;s performance and overall impact.
                </p>
                {showReadMore[6] && (
                  <span
                    className="read-more-btn"
                    onClick={() => toggleReadMore(6)}
                  >
                    {expandedSlides[6] ? "Read less" : "Read more"}
                  </span>
                )}
                <div className="ul-review-bottom">
                  <div className="ul-review-reviewer">
                    <div className="reviewer-image">
                      <img
                        src="/img/Mohamed Kamilagwa.jpg"
                        alt="Mohamed Kamilagwa"
                      />
                    </div>
                    <div>
                      <h3 className="reviewer-name">Mohamed Kamilagwa</h3>
                      <span className="reviewer-role">
                        CEO of Kalamu Education Foundation
                      </span>
                    </div>
                  </div>
                  <div className="ul-review-icon">
                    <i className="flaticon-left"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* Slide 7 */}
            <div className="swiper-slide">
              <div className="ul-review">
                <p
                  ref={(el) => (textRefs.current[7] = el)}
                  className={`ul-review-descr ${
                    expandedSlides[7] ? "expanded" : ""
                  }`}
                >
                  In 2023, we had the opportunity to participate in the
                  FINMANAGE (Financial Management) Training and Mentoring
                  program, which was funded by the NAMA Foundation. This program
                  provided us with the training and support we needed to develop
                  a strong financial management system. Through the program, we
                  learned how to develop a financial management plan, budget,
                  and cash flow statement. We also learned how to identify and
                  manage risks. As a result of the program, we are now able to
                  use our resources more efficiently and effectively to achieve
                  our mission. I am particularly grateful for the mentoring
                  support that we received from the FINMANAGE program. Our
                  mentor, Hotti, was a wealth of knowledge and experience. He
                  provided us with valuable guidance and support as we developed
                  and implemented our new financial management system.
                </p>
                {showReadMore[7] && (
                  <span
                    className="read-more-btn"
                    onClick={() => toggleReadMore(7)}
                  >
                    {expandedSlides[7] ? "Read less" : "Read more"}
                  </span>
                )}
                <div className="ul-review-bottom">
                  <div className="ul-review-reviewer">
                    <div className="reviewer-image">
                      <img src="/img/Said Bawazir.jpeg" alt="Said Bawazir" />
                    </div>
                    <div>
                      <h3 className="reviewer-name">Said Bawazir</h3>
                      <span className="reviewer-role">
                        Program Manager of An-Nahi Trust
                      </span>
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

        <div
          ref={paginationRef}
          className="ul-testimonial-slider-pagination"
        ></div>
      </div>

      <SwiperManager configs={swiperConfigs} />
    </section>
  );
};

export default TestimonialSlider;