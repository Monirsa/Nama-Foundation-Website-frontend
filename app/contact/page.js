import Header from "../header/Header";
// import Stats from "../sections/Stats";

export default function Collect() {
  return (
    <main>
      <section class="ul-breadcrumb ul-section-spacing">
        <div class="ul-container">
          <h2 class="ul-breadcrumb-title m-2">Contact us</h2>
          <ul class="ul-breadcrumb-nav">
            <li>
              <a href="index.html">Home</a>
            </li>
            <li>
              <span class="separator">
                <i class="flaticon-right"></i>
              </span>
            </li>
            <li>Contact us</li>
          </ul>
        </div>
      </section>

      <div class="ul-contact-infos ">
        <div class="ul-section-spacing ul-container">
          {/* <div class="row row-cols-md-3 row-cols-md-2 row-cols-xxs-1 ul-bs-row"> */}
          <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 ul-bs-row ">
            <div class="col">
              <div class="ul-contact-info">
                <div class="icon">
                  <i class="flaticon-phone-call"></i>
                </div>
                <div class="txt">
                  <span class="title">Phone number</span>
                  <a href="tel:+442045770077">+44 204 577 0077</a>
                </div>
              </div>
            </div>
            <div class="col">
              <div class="ul-contact-info">
                <div class="icon">
                  <i class="flaticon-comment"></i>
                </div>
                <div class="txt">
                  <span class="title">Email address</span>
                  <a href="mailto:fandi@gmail.com">fandi@gmail.com</a>
                </div>
              </div>
            </div>
            <div class="col">
              <div class="ul-contact-info">
                <div class="icon">
                  <i class="flaticon-location"></i>
                </div>
                <div class="txt">
                  <span class="title">Office Address</span>
                  <span class="descr">Washington Ave, NY</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="ul-contact-map">
        <iframe
          title="NAMA Foundation Location"
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d26799.241145634063!2d101.71967191413981!3d3.1653976788802356!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc37dac09b91bb%3A0x5fe9ced54552936d!2sNAMA%20Foundation!5e0!3m2!1sen!2smy!4v1756086391807!5m2!1sen!2smy"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <section class="ul-inner-contact ul-section-spacing">
        <div class="ul-section-heading justify-content-center text-center">
          <div>
            <span class="ul-section-sub-title">Contact us</span>
            <h2 class="ul-section-title">Feel Free To Write Us Anytime</h2>
          </div>
        </div>

        <div class="ul-inner-contact-container">
          <form action="#" class="ul-contact-form ul-form">
            <div class="row row-cols-1 row-cols-xxs-1 ul-bs-row">
              {/* <div class="row row-cols- row-cols-sm-2 ul-bs-row"> */}

              <div class="col">
                <div class="form-group">
                  <input
                    type="text"
                    name="name"
                    id="ul-contact-name"
                    placeholder="Your Name"
                  />
                </div>
              </div>
              <div class="col">
                <div class="form-group">
                  <input
                    type="email"
                    name="email"
                    id="ul-contact-email"
                    placeholder="Email Address"
                  />
                </div>
              </div>
              <div class="col-12">
                <div class="form-group">
                  <input
                    type="text"
                    name="subject"
                    id="ul-contact-subject"
                    placeholder="Subject"
                  />
                </div>
              </div>
              <div class="col-12">
                <div class="form-group">
                  <textarea
                    name="message"
                    id="ul-contact-msg"
                    placeholder="Type your message"
                  ></textarea>
                </div>
              </div>
              <div class="col-12 text-center">
                <button class="ul-btn">
                  <i class="flaticon-fast-forward-double-right-arrows-symbol"></i>{" "}
                  Get in Touch
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
