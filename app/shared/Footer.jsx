"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiClient } from "@/lib/api-client";

// Helper function to format date for display
const formatEventDate = (dateString) => {
  if (!dateString) return "";

  const date = new Date(dateString);
  const options = { year: "numeric", month: "short", day: "numeric" };
  return date.toLocaleDateString("en-US", options);
};

export function Footer() {
  const [recentEvents, setRecentEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch recent events from API
  useEffect(() => {
    const fetchRecentEvents = async () => {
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

            // Fetch remaining pages if there are more (limit to first 2 pages for footer)
            const totalPages = responseData.last_page || 1;
            const maxPages = Math.min(totalPages, 2);

            if (maxPages > 1) {
              const additionalPages = [];
              for (let page = 2; page <= maxPages; page++) {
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

          // Sort by date (most recent first) and limit to 2 for footer
          const sortedEvents = allPublishedEvents
            .sort((a, b) => {
              const dateA = new Date(a.start_date || a.eventDate || 0);
              const dateB = new Date(b.start_date || b.eventDate || 0);
              return dateB - dateA; // Most recent first
            })
            .slice(0, 2);

          setRecentEvents(sortedEvents);
        } else {
          setRecentEvents([]);
        }
      } catch (err) {
        console.error("Failed to fetch recent events:", err);
        setRecentEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRecentEvents();
  }, []);

  const handleSubmit = (e) => e.preventDefault(); // keep or replace with your logic

  return (
    <footer className="ul-footer">
      <div className="ul-footer-top">
        <div className="ul-footer-container">
          <div className="ul-footer-top-contact-infos">
            <div className="ul-footer-top-contact-info">
              <div className="ul-footer-top-contact-info-icon">
                <div className="ul-footer-top-contact-info-icon-inner">
                  <i className="flaticon-pin"></i>
                </div>
              </div>
              <div className="ul-footer-top-contact-info-txt">
                <span className="ul-footer-top-contact-info-label">
                  Address
                </span>
                <h5 className="ul-footer-top-contact-info-address">
                  Level 13, Menara Tokio Marine Life, No, 189,
                </h5>
                <h5 className="ul-footer-top-contact-info-address">
                  Jalan Tun Razak, 50400 Kuala Lumpur
                </h5>
              </div>
            </div>

            <div className="ul-footer-top-contact-info">
              <div className="ul-footer-top-contact-info-icon">
                <div className="ul-footer-top-contact-info-icon-inner">
                  <i className="flaticon-email"></i>
                </div>
              </div>
              <div className="ul-footer-top-contact-info-txt">
                <span className="ul-footer-top-contact-info-label">
                  Our Email
                </span>
                <h5 className="ul-footer-top-contact-info-address">
                  info@namafoundation.org
                </h5>
              </div>
            </div>

            <div className="ul-footer-top-contact-info">
              <div className="ul-footer-top-contact-info-icon">
                <div className="ul-footer-top-contact-info-icon-inner">
                  <i className="flaticon-telephone-call-1"></i>
                </div>
              </div>
              <div className="ul-footer-top-contact-info-txt">
                <span className="ul-footer-top-contact-info-label">Phone</span>
                <h5 className="ul-footer-top-contact-info-address">
                  +60321816646 /48
                </h5>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="ul-footer-middle">
        <div className="ul-footer-container">
          <div className="ul-footer-middle-wrapper wow animate__fadeInUp">
            <div className="ul-footer-about">
              <a href="/">
                <img src="/img/logo.png" alt="logo" className="logo" />
              </a>
              <p className="ul-footer-about-txt">
                NAMA Foundation is an international grant provider envisioned to
                become the Pioneer in Grants for Sustainable Development.
              </p>
              <div className="ul-footer-socials">
                <a href="https://www.facebook.com/namafoundation.org/">
                  <i className="flaticon-facebook"></i>
                </a>

                <a href="https://www.linkedin.com/company/namafoundation/posts/?feedView=all">
                  <i className="flaticon-linkedin-big-logo"></i>
                </a>
                <a href="https://www.youtube.com/channel/UC9u-61zhZXdfwBd4W2TXkrg">
                  <i className="flaticon-youtube"></i>
                </a>
              </div>
            </div>

            <div className="ul-footer-widget">
              <h3 className="ul-footer-widget-title">Quick Links</h3>
              <div className="ul-footer-widget-links">
                <a href="/about">About Us</a>
                <a href="/services">Our Services</a>
                <a href="/blog">Our Blogs</a>
                <a href="/faq">FAQ’S</a>
                <a href="/contact">Contact Us</a>
              </div>
            </div>

            <div className="ul-footer-widget ul-footer-recent-posts">
              <h3 className="ul-footer-widget-title">Recent Posts</h3>
              <div className="ul-blog-sidebar-posts">
                {loading ? (
                  <div className="ul-blog-sidebar-post ul-footer-post">
                    <div className="txt">
                      <span>Loading events...</span>
                    </div>
                  </div>
                ) : recentEvents.length === 0 ? (
                  <div className="ul-blog-sidebar-post ul-footer-post">
                    <div className="txt">
                      <span>No recent events</span>
                    </div>
                  </div>
                ) : (
                  recentEvents.map((event) => {
                    const formattedDate = formatEventDate(
                      event.start_date || event.eventDate
                    );
                    const imageUrl =
                      event.featured_image_url || "/img/blog-1.jpg";
                    const eventTitle =
                      event.title || event.eventName || "Event Title";

                    return (
                      <div
                        key={event.id}
                        className="ul-blog-sidebar-post ul-footer-post"
                      >
                        <div className="img">
                          <img
                            src={imageUrl}
                            alt={eventTitle}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                          />
                        </div>
                        <div className="txt">
                          <span className="date">
                            <span className="icon">
                              <i className="flaticon-calendar"></i>
                            </span>
                            <span>{formattedDate || "Date TBA"}</span>
                          </span>
                          <h4 className="title">
                            <Link href={`/events/${event.id}`}>
                              {eventTitle.length > 50
                                ? `${eventTitle.substring(0, 50)}...`
                                : eventTitle}
                            </Link>
                          </h4>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            <div className="ul-footer-widget ul-contact-widget">
              <h3 className="ul-footer-widget-title">Contact Us</h3>

              <div className="ul-footer-widget-links ul-footer-contact-links">
                <a href="mailto:info@example.com">
                  <i className="flaticon-mail"></i> info@namafoundation.org
                </a>
                <a href="tel:123-456-7890">
                  <i className="flaticon-telephone-call"></i> +60321816646 /48
                </a>
              </div>

              {/* Responsive Google Map */}
              <div
                className="ul-footer-map"
                aria-label="Map showing NAMA Foundation location"
              >
                <iframe
                  title="NAMA Foundation Location"
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d26799.241145634063!2d101.71967191413981!3d3.1653976788802356!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc37dac09b91bb%3A0x5fe9ced54552936d!2sNAMA%20Foundation!5e0!3m2!1sen!2smy!4v1756086391807!5m2!1sen!2smy"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* optional link */}
              <a
                className="ul-footer-map-link"
                href="https://maps.google.com/?q=NAMA%20Foundation"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="ul-footer-bottom">
        <div className="ul-footer-container">
          <div className="ul-footer-bottom-wrapper">
            <p className="copyright-txt">
              &copy; {new Date().getFullYear()} Copyright NAMA Foundation All
              Rights Reserved
            </p>
            <div className="ul-footer-bottom-nav">
              {/* <a href="#">Terms & Conditions</a> <a href="#">Privacy Policy</a> */}
            </div>
          </div>
        </div>
      </div>

      <div className="ul-footer-vectors">
        <img
          src="/img/footer-vector-img.png"
          alt="Footer Image"
          className="ul-footer-vector-1"
        />
      </div>
    </footer>
  );
}
