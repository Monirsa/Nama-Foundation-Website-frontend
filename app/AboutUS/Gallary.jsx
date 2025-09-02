import SwiperManager from "../js/SwiperManager";


export default function Gallary(){
     const swiperConfigs = [
    {
      selector: '.ul-blogs-slider',
      options: {
        slidesPerView: 2.6,
        loop: true,
        autoplay: { delay: 3000, disableOnInteraction: false },
        spaceBetween: 30,
        navigation: {
          nextEl: '.ul-blogs-slider-nav .next',
          prevEl: '.ul-blogs-slider-nav .prev',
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
      selector: '.ul-gallery-slider',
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
            {/* single gallery item */}
            <div className="ul-gallery-item swiper-slide">
              <img src="/img/gallery-item-1.png" alt="Gallery 1" />
              <div className="ul-gallery-item-btn-wrapper">
                <a href="/img/gallery-item-1.png" data-fslightbox="gallery"><i className="flaticon-instagram" /></a>
              </div>
            </div>

            {/* repeat items */}
            <div className="ul-gallery-item swiper-slide">
              <img src="/img/gallery-item-2.png" alt="Gallery 2" />
              <div className="ul-gallery-item-btn-wrapper">
                <a href="/img/gallery-item-2.png" data-fslightbox="gallery"><i className="flaticon-instagram" /></a>
              </div>
            </div>

            <div className="ul-gallery-item swiper-slide">
              <img src="/img/gallery-item-3.png" alt="Gallery 3" />
              <div className="ul-gallery-item-btn-wrapper">
                <a href="/img/gallery-item-3.png" data-fslightbox="gallery"><i className="flaticon-instagram" /></a>
              </div>
            </div>

            <div className="ul-gallery-item swiper-slide">
              <img src="/img/gallery-item-4.png" alt="Gallery 4" />
              <div className="ul-gallery-item-btn-wrapper">
                <a href="/img/gallery-item-4.png" data-fslightbox="gallery"><i className="flaticon-instagram" /></a>
              </div>
            </div>

            <div className="ul-gallery-item swiper-slide">
              <img src="/img/gallery-item-5.png" alt="Gallery 5" />
              <div className="ul-gallery-item-btn-wrapper">
                <a href="/img/gallery-item-5.png" data-fslightbox="gallery"><i className="flaticon-instagram" /></a>
              </div>
            </div>

            <div className="ul-gallery-item swiper-slide">
              <img src="/img/gallery-item-6.png" alt="Gallery 6" />
              <div className="ul-gallery-item-btn-wrapper">
                <a href="/img/gallery-item-6.png" data-fslightbox="gallery"><i className="flaticon-instagram" /></a>
              </div>
            </div>

            <div className="ul-gallery-item swiper-slide">
              <img src="/img/gallery-item-1.png" alt="Gallery 1 again" />
              <div className="ul-gallery-item-btn-wrapper">
                <a href="/img/gallery-item-1.png" data-fslightbox="gallery"><i className="flaticon-instagram" /></a>
              </div>
            </div>

            <div className="ul-gallery-item swiper-slide">
              <img src="/img/gallery-item-2.png" alt="Gallery 2 again" />
              <div className="ul-gallery-item-btn-wrapper">
                <a href="/img/gallery-item-2.png" data-fslightbox="gallery"><i className="flaticon-instagram" /></a>
              </div>
            </div>

          </div>
        </div>
              <SwiperManager configs={swiperConfigs} />

      </div>
    )
};