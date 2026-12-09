"use client";

import Link from "next/link";

export function Footer() {
  const handleSubmit = (e) => e.preventDefault();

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
                <h5
                  className="ul-footer-top-contact-info-address"
                  style={{ whiteSpace: "nowrap" }}
                >
                  Level 13, Menara Tokio Marine Life, No, 189,
                </h5>
                <h5
                  className="ul-footer-top-contact-info-address"
                  style={{ whiteSpace: "nowrap" }}
                >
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
                <span className="ul-footer-top-contact-info-label">Our Email</span>
                <h5 className="ul-footer-top-contact-info-address">
                  <a
                    href="mailto:info@namafoundation.org"
                    style={{ color: "inherit", textDecoration: "none" }}
                  >
                    info@namafoundation.org
                  </a>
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
                  <a
                    href="tel:+60321816646"
                    style={{ color: "inherit", textDecoration: "none" }}
                  >
                    +60321816646 /48
                  </a>
                </h5>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="ul-footer-middle">
        <div className="ul-footer-container">
          <div
            className="ul-footer-middle-wrapper wow animate__fadeInUp"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "30px",
              alignItems: "start",
            }}
          >
            <div className="ul-footer-about">
              <a href="/">
                <img src="/img/logo.png" alt="logo" className="logo" />
              </a>
              <p className="ul-footer-about-txt">
                NAMA Foundation is an international grant provider envisioned to
                become the Pioneer in Grants for Sustainable Development.
              </p>
              <div className="ul-footer-socials">
                <a
                  href="https://www.facebook.com/namafoundation.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="NAMA Foundation Facebook"
                >
                  <i className="flaticon-facebook"></i>
                </a>

                <a
                  href="https://www.linkedin.com/company/namafoundation/posts/?feedView=all"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="NAMA Foundation LinkedIn"
                >
                  <i className="flaticon-linkedin-big-logo"></i>
                </a>

                <a
                  href="https://www.youtube.com/channel/UC9u-61zhZXdfwBd4W2TXkrg"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="NAMA Foundation YouTube"
                >
                  <i className="flaticon-youtube"></i>
                </a>
              </div>
            </div>

            <div className="ul-footer-widget">
              <h3 className="ul-footer-widget-title">Quick Links</h3>
              <div className="ul-footer-widget-links">
                <Link href="/">Home</Link>
                <Link href="/AboutUS">Overview</Link>
                <Link href="/Team">Our Team</Link>
                <Link href="/our-partner">Our Partners</Link>
                <Link href="/contact">Contact Us</Link>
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
            <div className="ul-footer-bottom-nav"></div>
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