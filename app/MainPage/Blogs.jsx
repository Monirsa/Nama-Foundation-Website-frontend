// Blogs.jsx
"use client";

import { useEffect, useState } from "react";
import SwiperManager from "../js/SwiperManager";
import { apiClient } from "@/lib/api-client";

const galleryImages = [
  "/img/gallery1.jpg",
  "/img/gallery2.jpg",
  "/img/gallery3.jpg",
  "/img/gallery4.jpg",
  "/img/gallery5.jpg",
  "/img/gallery6.jpg",
  "/img/gallery7.jpg",
  "/img/gallery8.jpg",
];

export function Blogs() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const response = await apiClient.get("/events");

        if (response?.success && response?.data) {
          const responseData = response.data;
          let allPublishedEvents = [];

          if (responseData.data && Array.isArray(responseData.data)) {
            allPublishedEvents = responseData.data.filter(
              (event) => event.status?.toLowerCase().trim() === "published"
            );
          } else if (Array.isArray(responseData)) {
            allPublishedEvents = responseData.filter(
              (event) => event.status?.toLowerCase().trim() === "published"
            );
          }

          setEvents(allPublishedEvents.slice(0, 6));
        } else {
          setEvents([]);
        }
      } catch (err) {
        console.error("Failed to fetch events:", err);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const swiperConfigs = [
    {
      selector: ".nama-gallery-slider",
      options: {
        slidesPerView: 5.2,
        loop: true,
        autoplay: { delay: 2500, disableOnInteraction: false },
        spaceBetween: 26,
        breakpoints: {
          0: { slidesPerView: 1.15, spaceBetween: 16 },
          480: { slidesPerView: 1.5, spaceBetween: 18 },
          768: { slidesPerView: 2.5, spaceBetween: 20 },
          1024: { slidesPerView: 3.5, spaceBetween: 22 },
          1400: { slidesPerView: 5.2, spaceBetween: 26 },
        },
      },
    },
  ];

  return (
    <>
      <section className="nama-gallery-section">
        <style jsx>{`
          .nama-gallery-section {
            position: relative !important;
            overflow: hidden !important;
            background: linear-gradient(180deg, #ffffff 0%, #fafafa 100%) !important;
            padding: clamp(70px, 7vw, 120px) 0 !important;
          }

          .nama-gallery-header {
            text-align: center !important;
            margin-bottom: clamp(35px, 4vw, 65px) !important;
          }

          .nama-gallery-subtitle {
            display: inline-block !important;
            padding: 9px 18px !important;
            border-radius: 999px !important;
            background: rgba(221, 186, 58, 0.13) !important;
            color: #121235 !important;
            font-weight: 800 !important;
            font-size: 14px !important;
            margin-bottom: 16px !important;
            font-family: var(--font-quicksand) !important;
          }

          .nama-gallery-title {
            font-family: var(--font-quicksand) !important;
            font-size: clamp(34px, 3.16vw, 60px) !important;
            font-weight: 900 !important;
            color: var(--ul-black) !important;
            margin-bottom: 16px !important;
            transition: color 0.3s ease !important;
          }

          .nama-gallery-title:hover {
            color: var(--ul-primary) !important;
          }

          .nama-gallery-line {
            width: clamp(110px, 9vw, 170px) !important;
            height: 6px !important;
            background: linear-gradient(90deg, #ddba3a, #faa019) !important;
            border-radius: 999px !important;
            margin: 0 auto !important;
          }

          .nama-gallery-slider {
            overflow: visible !important;
            padding: 10px 0 45px !important;
          }

          .nama-gallery-item {
            position: relative !important;
            height: clamp(250px, 19vw, 340px) !important;
            border-radius: 28px !important;
            overflow: hidden !important;
            background: #ffffff !important;
            box-shadow: 0 18px 55px rgba(18, 18, 53, 0.12) !important;
            border: 1px solid rgba(221, 186, 58, 0.18) !important;
            transition: 0.35s ease !important;
          }

          .nama-gallery-item:hover {
            transform: translateY(-8px) !important;
            box-shadow: 0 28px 80px rgba(18, 18, 53, 0.18) !important;
            border-color: #ddba3a !important;
          }

          .nama-gallery-img {
            width: 100% !important;
            height: 100% !important;
            object-fit: cover !important;
            display: block !important;
            transition: transform 0.45s ease !important;
          }

          .nama-gallery-item:hover .nama-gallery-img {
            transform: scale(1.08) !important;
          }

          .nama-gallery-overlay {
            position: absolute !important;
            inset: 0 !important;
            background: linear-gradient(
              180deg,
              rgba(18, 18, 53, 0) 35%,
              rgba(18, 18, 53, 0.55) 100%
            ) !important;
            opacity: 0 !important;
            transition: 0.35s ease !important;
            z-index: 2 !important;
          }

          .nama-gallery-item:hover .nama-gallery-overlay {
            opacity: 1 !important;
          }

          .nama-gallery-btn {
            position: absolute !important;
            right: 20px !important;
            bottom: 20px !important;
            z-index: 3 !important;
            width: 52px !important;
            height: 52px !important;
            border-radius: 50% !important;
            background: #ddba3a !important;
            color: #121235 !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            text-decoration: none !important;
            opacity: 0 !important;
            transform: translateY(10px) !important;
            transition: 0.35s ease !important;
          }

          .nama-gallery-item:hover .nama-gallery-btn {
            opacity: 1 !important;
            transform: translateY(0) !important;
          }

          .nama-gallery-btn:hover {
            background: #ffffff !important;
            color: #121235 !important;
          }
        `}</style>

        <div className="nama-gallery-header">
          <span className="nama-gallery-subtitle">Gallery</span>
          <h2 className="nama-gallery-title">NAMA Foundation Gallery</h2>
          <div className="nama-gallery-line" />
        </div>

        <div className="nama-gallery-slider swiper">
          <div className="swiper-wrapper">
            {galleryImages.map((src, index) => (
              <div className="nama-gallery-item swiper-slide" key={src}>
                <img
                  src={src}
                  alt={`Gallery ${index + 1}`}
                  className="nama-gallery-img"
                />

                <div className="nama-gallery-overlay" />

                <a
                  href="https://www.facebook.com/namafoundation.org/photos/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nama-gallery-btn"
                  aria-label="View gallery on Facebook"
                >
                  <i className="flaticon-facebook" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SwiperManager configs={swiperConfigs} />
    </>
  );
}