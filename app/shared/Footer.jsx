"use client";
export function Footer() {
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
                <a href="#">
                  <i className="flaticon-facebook"></i>
                </a>
                <a href="#">
                  <i className="flaticon-twitter"></i>
                </a>
                <a href="#">
                  <i className="flaticon-linkedin-big-logo"></i>
                </a>
                <a href="#">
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
                <div className="ul-blog-sidebar-post ul-footer-post">
                  <div className="img">
                    <img src="/img/blog-2.jpg" alt="Post Image" />
                  </div>
                  <div className="txt">
                    <span className="date">
                      <span className="icon">
                        <i className="flaticon-calendar"></i>
                      </span>
                      <span>May 12, 2025</span>
                    </span>
                    <h4 className="title">
                      <a href="/blog/details">
                        There are many vario ns of passages of
                      </a>
                    </h4>
                  </div>
                </div>

                <div className="ul-blog-sidebar-post ul-footer-post">
                  <div className="img">
                    <img src="/img/blog-1.jpg" alt="Post Image" />
                  </div>
                  <div className="txt">
                    <span className="date">
                      <span className="icon">
                        <i className="flaticon-calendar"></i>
                      </span>
                      <span>May 12, 2025</span>
                    </span>
                    <h4 className="title">
                      <a href="/blog/details">
                        There are many vario ns of passages of
                      </a>
                    </h4>
                  </div>
                </div>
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
              &copy; {new Date().getFullYear()} Copyright NAMA Foundation All Rights Reserved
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
