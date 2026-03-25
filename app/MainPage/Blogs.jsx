// Blogs.jsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Swiper, { Navigation, Autoplay } from "swiper";
import "swiper/css";
import SwiperManager from "../js/SwiperManager";
import { apiClient } from "@/lib/api-client";

// Helper function to format date
const formatEventDate = (dateString) => {
  if (!dateString) return { day: "", month: "" };

  const date = new Date(dateString);
  const day = date.getDate();
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const month = monthNames[date.getMonth()];

  return { day, month };
};

export function Blogs() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch events from API
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const response = await apiClient.get("/events");

        if (response?.success && response?.data) {
          const responseData = response.data;
          let allPublishedEvents = [];

          // Handle different response structures
          if (responseData.data && Array.isArray(responseData.data)) {
            // Paginated response structure
            allPublishedEvents = responseData.data.filter(
              (event) => event.status?.toLowerCase().trim() === "published"
            );

            // Fetch remaining pages if there are more
            const totalPages = responseData.last_page || 1;

            if (totalPages > 1) {
              const additionalPages = [];
              for (let page = 2; page <= totalPages; page++) {
                try {
                  const pageResponse = await apiClient.get(
                    `/events?page=${page}`
                  );
                  if (pageResponse?.success && pageResponse?.data?.data) {
                    const pageEvents = pageResponse.data.data.filter(
                      (event) =>
                        event.status?.toLowerCase().trim() === "published"
                    );
                    additionalPages.push(...pageEvents);
                  }
                } catch (err) {
                  console.warn(`Failed to fetch page ${page}:`, err);
                }
              }
              allPublishedEvents = [...allPublishedEvents, ...additionalPages];
            }
          } else if (Array.isArray(responseData)) {
            // Direct array response
            allPublishedEvents = responseData.filter(
              (event) => event.status?.toLowerCase().trim() === "published"
            );
          }

          // Show more events for smoother looping (at least 6 for better loop effect)
          // If we have fewer than 6, we'll duplicate them for smooth looping
          const eventsToShow =
            allPublishedEvents.length >= 6
              ? allPublishedEvents.slice(0, 6)
              : allPublishedEvents;
          setEvents(eventsToShow);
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
      selector: ".ul-blogs-slider",
      options: {
        slidesPerView: 2.6,
        loop: true,
        loopedSlides: 3,
        autoplay: {
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        },
        spaceBetween: 30,
        grabCursor: true,
        touchEventsTarget: "container",
        allowTouchMove: true,
        navigation: {
          nextEl: ".ul-blogs-slider-nav .next",
          prevEl: ".ul-blogs-slider-nav .prev",
        },
        breakpoints: {
          0: {
            slidesPerView: 1,
            loopedSlides: 2,
          },
          480: {
            slidesPerView: 2,
            spaceBetween: 15,
            loopedSlides: 2,
          },
          576: {
            slidesPerView: 1,
            spaceBetween: 20,
            loopedSlides: 2,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 15,
            loopedSlides: 2,
          },
          1200: {
            slidesPerView: 2.3,
            spaceBetween: 20,
            loopedSlides: 3,
          },
        },
      },
    },
    {
      selector: ".ul-gallery-slider",
      options: {
        slidesPerView: 6,
        loop: true,
        autoplay: { delay: 2500, disableOnInteraction: false },
        spaceBetween: 15,
        breakpoints: {
          0: { slidesPerView: 2 },
          480: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 6 },
        },
      },
    },
  ];

  return (
    <>

      {/* GALLERY SECTION START */}
<div className="ul-gallery overflow-hidden ul-section-spacing mx-auto pt-0">
  <div className="ul-gallery-slider swiper">
    <div className="swiper-wrapper">
      {/* single gallery item */}
      <div className="ul-gallery-item swiper-slide">
        <img src="/img/gallery1.jpg" alt="Gallery 1" />
        <div className="ul-gallery-item-btn-wrapper">
          <a
            href="https://www.facebook.com/namafoundation.org/photos/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="flaticon-facebook" />
          </a>
        </div>
      </div>

      <div className="ul-gallery-item swiper-slide">
        <img src="/img/gallery2.jpg" alt="Gallery 2" />
        <div className="ul-gallery-item-btn-wrapper">
          <a
            href="https://www.facebook.com/namafoundation.org/photos/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="flaticon-facebook" />
          </a>
        </div>
      </div>

      <div className="ul-gallery-item swiper-slide">
        <img src="/img/gallery3.jpg" alt="Gallery 3" />
        <div className="ul-gallery-item-btn-wrapper">
          <a
            href="https://www.facebook.com/namafoundation.org/photos/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="flaticon-facebook" />
          </a>
        </div>
      </div>

      <div className="ul-gallery-item swiper-slide">
        <img src="/img/gallery4.jpg" alt="Gallery 4" />
        <div className="ul-gallery-item-btn-wrapper">
          <a
            href="https://www.facebook.com/namafoundation.org/photos/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="flaticon-facebook" />
          </a>
        </div>
      </div>

      <div className="ul-gallery-item swiper-slide">
        <img src="/img/gallery5.jpg" alt="Gallery 5" />
        <div className="ul-gallery-item-btn-wrapper">
          <a
            href="https://www.facebook.com/namafoundation.org/photos/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="flaticon-facebook" />
          </a>
        </div>
      </div>

      <div className="ul-gallery-item swiper-slide">
        <img src="/img/gallery6.jpg" alt="Gallery 6" />
        <div className="ul-gallery-item-btn-wrapper">
          <a
            href="https://www.facebook.com/namafoundation.org/photos/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="flaticon-facebook" />
          </a>
        </div>
      </div>

      <div className="ul-gallery-item swiper-slide">
        <img src="/img/gallery7.jpg" alt="Gallery 7" />
        <div className="ul-gallery-item-btn-wrapper">
          <a
            href="https://www.facebook.com/namafoundation.org/photos/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="flaticon-facebook" />
          </a>
        </div>
      </div>

      <div className="ul-gallery-item swiper-slide">
        <img src="/img/gallery8.jpg" alt="Gallery 8" />
        <div className="ul-gallery-item-btn-wrapper">
          <a
            href="https://www.facebook.com/namafoundation.org/photos/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="flaticon-facebook" />
          </a>
        </div>
      </div>
    </div>
  </div>
</div>
      {/* GALLERY SECTION END */}
      <SwiperManager configs={swiperConfigs} />
    </>
  );
}
