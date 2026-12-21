"use client";

import { useEffect, useRef, useState } from "react";
import SwiperManager from "../js/SwiperManager";

const testimonials = [
  {
    text: "In 2023, we had the opportunity to participate in the FINMANAGE new financial management system.",
    img: "/img/Salem Abdullah.jpg",
    name: "Salem Abdullah",
    role: "Program Manager of Education Aid International",
  },
  {
    text: "Working with the NAMA Foundation through Education Aid International has been an exceptional experience. Their commitment to empowering communities through education and capacity-building initiatives aligns perfectly with our mission. Their support has advanced our EduQard program, providing students with financial assistance to pursue their educational goals.",
    img: "/img/Fathan Mubina.jpg",
    name: "Fathan Mubina",
    role: "NAMA Fund Indonesia coordinator of Rumah Kepemimpinan",
  },
  {
    text: "This program really helped me in improving the quality of my education. This program challenges me to maximize my potential and give my best to Nama Foundation because I feel that Nama Foundation has given its best to every awardee.",
    img: "/img/Zahrana Aulia.jpeg",
    name: "Zahrana Aulia",
    role: "Awardee of NAMA FUND INDONESIA",
  },
  {
    text: "Because Insan Mandiri is still in the development stage, we are greatly helped by the educational facilities provided by NAMA Foundation and NICE Indonesia.",
    img: "/img/Mrs Eliya.jpg",
    name: "Mrs Eliya",
    role: "Principal of SMPIT Insan Mandiri Parung",
  },
  {
    text: "The SNMS project is very useful and makes our school administration work more effective and practical. This project is even better if it is integrated with other educational activities at school.",
    img: "/img/Ustaz. Arief.jpg",
    name: "Ustaz. Arief",
    role: "Principal of SMPIT Darul Quran Mulia",
  },
  {
    text: "Before NAMA Foundation's support, our school was in a state of disrepair. Thanks to NAMA Foundation's support, our school has been transformed with better classrooms, furniture, facilities, and learning materials.",
    img: "/img/Ibrahim.jpg",
    name: "Ibrahim",
    role: "Head Master of Aswidiq Islamic",
  },
  {
    text: "As the leader of Kalam Education Foundation, I found the CSO Lead Training and Mentoring program to be invaluable. The program provided me with tools and resources to improve our organization’s performance and impact.",
    img: "/img/Mohamed Kamilagwa.jpg",
    name: "Mohamed Kamilagwa",
    role: "CEO of Kalamu Education Foundation",
  },
  {
    text: "The FINMANAGE Training and Mentoring program helped us develop a strong financial management system. We learned how to plan, budget, manage cash flow, and use our resources more efficiently.",
    img: "/img/Said Bawazir.jpeg",
    name: "Said Bawazir",
    role: "Program Manager of An-Nahi Trust",
  },
];

const TestimonialSlider = () => {
  const paginationRef = useRef(null);
  const [expandedSlides, setExpandedSlides] = useState({});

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
        spaceBetween: 24,
        pagination: {
          el: paginationRef.current,
          clickable: true,
        },
        breakpoints: {
          768: { slidesPerView: 1 },
          992: { slidesPerView: 2 },
          1200: { slidesPerView: 3 },
          1680: { slidesPerView: 4 },
        },
      },
    },
  ];

  // Draw the Facebook Page box. The SDK only scans the page once when it loads,
  // so on later visits (e.g. coming back to Home from another page) it stays blank.
  useEffect(() => {
    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      if (window.FB?.XFBML) {
        window.FB.XFBML.parse();
        clearInterval(timer);
      } else if (tries > 20) {
        clearInterval(timer);
      }
    }, 500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (paginationRef.current) {
      swiperConfigs[0].options.pagination.el = paginationRef.current;
    }
  }, []);

  const toggleReadMore = (index) => {
    setExpandedSlides((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <section className="ul-testimonial ul-section-spacing testimonial-section">
      <style jsx>{`
        .testimonial-section {
          background: linear-gradient(180deg, #ffffff 0%, #fafafa 100%);
          overflow: visible;
        }

        .nama-facebook-feed {
          max-width: 1100px;
          margin: 0 auto clamp(60px, 6vw, 100px);
          text-align: center;
        }

        .nama-facebook-subtitle {
          display: inline-block;
          padding: 9px 18px;
          border-radius: 999px;
          background: rgba(221, 186, 58, 0.13);
          color: #121235;
          font-weight: 800;
          font-size: 14px;
          margin-bottom: 16px;
        }

        .nama-facebook-title {
          font-family: var(--font-quicksand);
          font-size: clamp(34px, 3.16vw, 60px);
          font-weight: 900;
          color: var(--ul-black);
          margin-bottom: 14px;
          transition: color 0.3s ease;
        }

        .nama-facebook-title:hover {
          color: var(--ul-primary);
        }

        .nama-facebook-desc {
          color: #5f5f6b;
          font-size: 17px;
          line-height: 1.8;
          margin-bottom: 35px;
        }

        .nama-facebook-card {
          max-width: 560px;
          margin: 0 auto;
          background: #ffffff;
          border-radius: 28px;
          padding: 18px;
          box-shadow: 0 24px 75px rgba(18, 18, 53, 0.1);
          border: 1px solid rgba(221, 186, 58, 0.16);
        }

        .ul-testimonial-container {
          position: relative;
          overflow: visible;
        }

        .ul-section-heading {
          margin-bottom: clamp(35px, 4vw, 65px);
        }

        .ul-section-title {
          transition: color 0.3s ease;
        }

        .ul-section-title:hover {
          color: var(--ul-primary);
        }

        .ul-testimonial-slider {
          overflow: visible;
          padding: 18px 0 55px;
        }

        .ul-testimonial-slider .swiper-wrapper {
          align-items: stretch;
        }

        .ul-testimonial-slider .swiper-slide {
          height: auto;
        }

        .ul-review {
          height: 100%;
          min-height: 520px;
          background: #ffffff;
          border-radius: 28px;
          padding: clamp(26px, 2.2vw, 38px);
          border: 1px solid rgba(221, 186, 58, 0.16);
          box-shadow: 0 18px 55px rgba(18, 18, 53, 0.08);
          transition: 0.35s ease;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .ul-review:hover {
          transform: translateY(-8px);
          border-color: #ddba3a;
          box-shadow: 0 28px 80px rgba(18, 18, 53, 0.14);
        }

        .ul-review-descr {
          color: #5f5f6b;
          line-height: 1.8;
          font-size: 15.5px;
          margin-bottom: 20px;
          display: -webkit-box;
          -webkit-line-clamp: 7;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .ul-review-descr.expanded {
          display: block;
          overflow: visible;
        }

        .read-more-btn {
          display: inline-block;
          color: #ddba3a;
          font-weight: 800;
          cursor: pointer;
          margin-bottom: 22px;
        }

        .ul-review-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          border-top: 1px solid rgba(18, 18, 53, 0.08);
          padding-top: 22px;
          margin-top: auto;
        }

        .ul-review-reviewer {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .reviewer-image {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          overflow: hidden;
          border: 3px solid rgba(221, 186, 58, 0.35);
          flex-shrink: 0;
        }

        .reviewer-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .reviewer-name {
          font-size: 18px;
          font-weight: 900;
          color: var(--ul-black);
          margin-bottom: 4px;
          font-family: var(--font-quicksand);
        }

        .reviewer-role {
          display: block;
          color: #6b6b75;
          font-size: 13.5px;
          line-height: 1.5;
        }

        .ul-review-icon {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: rgba(221, 186, 58, 0.13);
          color: #121235;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ul-testimonial-slider-pagination {
          margin-top: 10px;
          text-align: center;
        }

        @media (max-width: 767px) {
          .ul-review {
            min-height: auto;
          }

          .ul-review-bottom {
            align-items: flex-start;
          }

          .ul-review-icon {
            display: none;
          }
        }
      `}</style>

      <div className="nama-facebook-feed">
        <div className="nama-facebook-header">
          <span className="nama-facebook-subtitle">Latest Updates</span>

          <h2 className="nama-facebook-title">NAMA Foundation Facebook Feed</h2>

          <p className="nama-facebook-desc">
            Follow our latest activities, partnerships, events, and community
            updates.
          </p>
        </div>

        <div className="nama-facebook-card">
          <div
            className="fb-page"
            data-href="https://www.facebook.com/namafoundation.org"
            data-tabs="timeline"
            data-width="500"
            data-height="720"
            data-small-header="false"
            data-adapt-container-width="true"
            data-hide-cover="false"
            data-show-facepile="true"
          ></div>
        </div>
      </div>

      <div className="ul-testimonial-container">
        <div className="ul-section-heading text-center">
          <div className="ul-tes">
            <span className="ul-section-sub-title">Testimonials</span>
            <h2 className="ul-section-title">
              What Our Beneficiaries Say
            </h2>
          </div>
        </div>

        <div className="ul-testimonial-slider swiper">
          <div className="swiper-wrapper">
            {testimonials.map((item, index) => (
              <div className="swiper-slide" key={index}>
                <div className="ul-review">
                  <div>
                    <p
                      className={`ul-review-descr ${
                        expandedSlides[index] ? "expanded" : ""
                      }`}
                    >
                      {item.text}
                    </p>

                    {item.text.length > 420 && (
                      <span
                        className="read-more-btn"
                        onClick={() => toggleReadMore(index)}
                      >
                        {expandedSlides[index] ? "Read less" : "Read more"}
                      </span>
                    )}
                  </div>

                  <div className="ul-review-bottom">
                    <div className="ul-review-reviewer">
                      <div className="reviewer-image">
                        <img src={item.img} alt={item.name} />
                      </div>

                      <div>
                        <h3 className="reviewer-name">{item.name}</h3>
                        <span className="reviewer-role">{item.role}</span>
                      </div>
                    </div>

                    <div className="ul-review-icon">
                      <i className="flaticon-left"></i>
                    </div>
                  </div>
                </div>
              </div>
            ))}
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