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
      {/* BLOG SECTION START */}
      {!loading && events.length > 0 && (
        <section className="ul-blogs ul-section-spacing">
          <div className="ul-blogs-container wow animate__fadeInUp">
            <div className="row gy-3">
              {/* section heading */}
              <div className="col-sm-5">
                <div className="ul-section-heading">
                  <div className="left">
                    <span className="ul-section-sub-title"> Latest Blog </span>
                    <h2 className="ul-section-title">Read Our Latest News</h2>
                    <p className="ul-section-descr">
                      We help companies develop powerful corporate social
                      responsibility, grantmaking, and employee engagement
                      strategies.
                    </p>
                    <div className="ul-blogs-slider-nav ul-slider-nav">
                      <button className="prev">
                        <i className="flaticon-back" />
                      </button>
                      <button className="next">
                        <i className="flaticon-next" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* blog slider */}
              <div className="col-sm-7">
                <div className="ul-blogs-slider swiper">
                  <div className="swiper-wrapper">
                    {loading ? (
                      <div className="swiper-slide">
                        <div className="ul-blog">
                          <div className="text-center py-5">
                            <p>Loading events...</p>
                          </div>
                        </div>
                      </div>
                    ) : events.length === 0 ? (
                      <div className="swiper-slide">
                        <div className="ul-blog">
                          <div className="text-center py-5">
                            <p>No events available</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      events.map((event) => {
                        const { day, month } = formatEventDate(
                          event.start_date
                        );
                        const imageUrl =
                          event.featured_image_url || "/img/blog-1.jpg";

                        return (
                          <div key={event.id} className="swiper-slide">
                            <div className="ul-blog">
                              <div className="ul-blog-img">
                                <img
                                  src={imageUrl}
                                  alt={event.title || "Event"}
                                />
                                {day && month && (
                                  <div className="date">
                                    <span className="number">{day}</span>
                                    <span className="txt">{month}</span>
                                  </div>
                                )}
                              </div>
                              <div className="ul-blog-txt">
                                <div className="ul-blog-infos">
                                  {/* single info */}
                                  <div className="ul-blog-info">
                                    <span className="icon">
                                      <i className="flaticon-account" />
                                    </span>
                                    <span className="text font-normal text-[14px] text-etGray">
                                      {event.creatorUsername || "By Admin"}
                                    </span>
                                  </div>
                                  {/* single info */}
                                  <div className="ul-blog-info">
                                    <span className="icon">
                                      <i className="flaticon-price-tag" />
                                    </span>
                                    <span className="text font-normal text-[14px] text-etGray">
                                      {event.eventType || "Event"}
                                    </span>
                                  </div>
                                </div>
                                <Link
                                  href={`/events/${event.id}`}
                                  className="ul-blog-title"
                                >
                                  {event.title ||
                                    event.eventName ||
                                    "Event Title"}
                                </Link>
                                <Link
                                  href={`/events/${event.id}`}
                                  className="ul-blog-btn"
                                >
                                  Read More{" "}
                                  <span className="icon">
                                    <i className="flaticon-next" />
                                  </span>
                                </Link>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* GALLERY SECTION START */}
      <div className="ul-gallery overflow-hidden ul-section-spacing mx-auto pt-0">
        <div className="ul-gallery-slider swiper">
          <div className="swiper-wrapper">
            {/* single gallery item */}
            <div className="ul-gallery-item swiper-slide">
              <img src="/img/gallery-item-1.png" alt="Gallery 1" />
              <div className="ul-gallery-item-btn-wrapper">
                <a href="/img/gallery-item-1.png" data-fslightbox="gallery">
                  <i className="flaticon-instagram" />
                </a>
              </div>
            </div>

            {/* repeat items */}
            <div className="ul-gallery-item swiper-slide">
              <img src="/img/gallery-item-2.png" alt="Gallery 2" />
              <div className="ul-gallery-item-btn-wrapper">
                <a href="/img/gallery-item-2.png" data-fslightbox="gallery">
                  <i className="flaticon-instagram" />
                </a>
              </div>
            </div>

            <div className="ul-gallery-item swiper-slide">
              <img src="/img/gallery-item-3.png" alt="Gallery 3" />
              <div className="ul-gallery-item-btn-wrapper">
                <a href="/img/gallery-item-3.png" data-fslightbox="gallery">
                  <i className="flaticon-instagram" />
                </a>
              </div>
            </div>

            <div className="ul-gallery-item swiper-slide">
              <img src="/img/gallery-item-4.png" alt="Gallery 4" />
              <div className="ul-gallery-item-btn-wrapper">
                <a href="/img/gallery-item-4.png" data-fslightbox="gallery">
                  <i className="flaticon-instagram" />
                </a>
              </div>
            </div>

            <div className="ul-gallery-item swiper-slide">
              <img src="/img/gallery-item-5.png" alt="Gallery 5" />
              <div className="ul-gallery-item-btn-wrapper">
                <a href="/img/gallery-item-5.png" data-fslightbox="gallery">
                  <i className="flaticon-instagram" />
                </a>
              </div>
            </div>

            <div className="ul-gallery-item swiper-slide">
              <img src="/img/gallery-item-6.png" alt="Gallery 6" />
              <div className="ul-gallery-item-btn-wrapper">
                <a href="/img/gallery-item-6.png" data-fslightbox="gallery">
                  <i className="flaticon-instagram" />
                </a>
              </div>
            </div>

            <div className="ul-gallery-item swiper-slide">
              <img src="/img/gallery-item-1.png" alt="Gallery 1 again" />
              <div className="ul-gallery-item-btn-wrapper">
                <a href="/img/gallery-item-1.png" data-fslightbox="gallery">
                  <i className="flaticon-instagram" />
                </a>
              </div>
            </div>

            <div className="ul-gallery-item swiper-slide">
              <img src="/img/gallery-item-2.png" alt="Gallery 2 again" />
              <div className="ul-gallery-item-btn-wrapper">
                <a href="/img/gallery-item-2.png" data-fslightbox="gallery">
                  <i className="flaticon-instagram" />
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
