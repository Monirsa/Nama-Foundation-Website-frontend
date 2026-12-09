export function Video() {
  return (
    <section className="ul-donations ul-section-spacing overflow-hidden">
      {/* <!-- heading --> */}
      <div className="ul-container">
        <div className="ul-section-heading ul-donations-heading justify-content-between text-center">
          <div className="left">
            <span className="ul-section-sub-title">
              <span className="txt">Driving Impact</span>
            </span>
            <h2 className="ul-section-title">
              Creating opportunities, empowering communities, and building a better future through sustainable impact
            </h2>
          </div>

          <div className="ul-slider-nav ul-donations-slider-nav"></div>
        </div>
      </div>

      {/* <!-- DONTATIONS slider --> */}
      <div className="ul-container wow animate__fadeInUp">
        <div className="ul-donations-slider swiper overflow-visible">
          <div className="swiper-wrapper">
            {/* <!-- single item --> */}
            <div className="swiper-slide">
              <div className="ul-donation">
                <div className="ul-donation-txt">
                  <iframe
                    className="video"
                    src="https://www.youtube.com/embed/S-CWKq_eEtc"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="ul-dontations-slider-pagination d-none"></div>
        </div>
      </div>
    </section>
  );
}
