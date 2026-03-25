import SwiperManager from "../js/SwiperManager";

export default function Gallary() {
  const swiperConfigs = [
    {
      selector: ".ul-blogs-slider",
      options: {
        slidesPerView: 2.6,
        loop: true,
        autoplay: { delay: 3000, disableOnInteraction: false },
        spaceBetween: 30,
        navigation: {
          nextEl: ".ul-blogs-slider-nav .next",
          prevEl: ".ul-blogs-slider-nav .prev",
        },
        breakpoints: {
          0: { slidesPerView: 1 },
          480: { slidesPerView: 2, spaceBetween: 15 },
          576: { slidesPerView: 1, spaceBetween: 20 },
          768: { slidesPerView: 2, spaceBetween: 15 },
          1200: { slidesPerView: 2.3, spaceBetween: 20 },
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
    <div className="ul-gallery overflow-hidden ul-section-spacing mx-auto pt-5">
      <div className="ul-gallery-slider swiper">
        <div className="swiper-wrapper">

          {/* Gallery 1 */}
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

          {/* Gallery 2 */}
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

          {/* Gallery 3 */}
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

          {/* Gallery 4 */}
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

          {/* Gallery 5 */}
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

          {/* Gallery 6 */}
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

          {/* Gallery 7 */}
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

          {/* Gallery 8 */}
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

      <SwiperManager configs={swiperConfigs} />
    </div>
  );
}