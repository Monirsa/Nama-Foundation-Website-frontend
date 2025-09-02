// Blogs.jsx
'use client';

import { useEffect } from 'react';
import Swiper, { Navigation, Autoplay } from 'swiper';
import 'swiper/css';
import SwiperManager from '../js/SwiperManager';

export function Blogs() {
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
    <>
      {/* BLOG SECTION START */}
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
                    We help companies develop powerful corporate social responsibility, grantmaking, and employee engagement strategies.
                  </p>
                  <div className="ul-blogs-slider-nav ul-slider-nav">
                    <button className="prev"><i className="flaticon-back" /></button>
                    <button className="next"><i className="flaticon-next" /></button>
                  </div>
                </div>
              </div>
            </div>

            {/* blog slider */}
            <div className="col-sm-7">
              <div className="ul-blogs-slider swiper">
                <div className="swiper-wrapper">
                  {/* single blog */}
                  <div className="swiper-slide">
                    <div className="ul-blog">
                      <div className="ul-blog-img">
                        <img src="/img/blog-1.jpg" alt="Blog 1" />
                        <div className="date">
                          <span className="number">15</span>
                          <span className="txt">Dec</span>
                        </div>
                      </div>
                      <div className="ul-blog-txt">
                        <div className="ul-blog-infos">
                          {/* single info */}
                          <div className="ul-blog-info">
                            <span className="icon"><i className="flaticon-account" /></span>
                            <span className="text font-normal text-[14px] text-etGray">By Admin</span>
                          </div>
                          {/* single info */}
                          <div className="ul-blog-info">
                            <span className="icon"><i className="flaticon-price-tag" /></span>
                            <span className="text font-normal text-[14px] text-etGray">Donation</span>
                          </div>
                        </div>
                        <a href="blog-details.html" className="ul-blog-title">Give Education, It’s The Best Gift Ever.</a>
                        <a href="blog-details.html" className="ul-blog-btn">Read More <span className="icon"><i className="flaticon-next" /></span></a>
                      </div>
                    </div>
                  </div>

                  {/* single blog */}
                  <div className="swiper-slide">
                    <div className="ul-blog">
                      <div className="ul-blog-img">
                        <img src="/img/blog-2.jpg" alt="Blog 2" />
                        <div className="date">
                          <span className="number">15</span>
                          <span className="txt">Dec</span>
                        </div>
                      </div>
                      <div className="ul-blog-txt">
                        <div className="ul-blog-infos">
                          <div className="ul-blog-info">
                            <span className="icon"><i className="flaticon-account" /></span>
                            <span className="text font-normal text-[14px] text-etGray">By Admin</span>
                          </div>
                          <div className="ul-blog-info">
                            <span className="icon"><i className="flaticon-price-tag" /></span>
                            <span className="text font-normal text-[14px] text-etGray">Donation</span>
                          </div>
                        </div>
                        <a href="blog-details.html" className="ul-blog-title">Don’t treat oceans as universal garbage cans</a>
                        <a href="blog-details.html" className="ul-blog-btn">Read More <span className="icon"><i className="flaticon-next" /></span></a>
                      </div>
                    </div>
                  </div>

                  {/* single blog */}
                  <div className="swiper-slide">
                    <div className="ul-blog">
                      <div className="ul-blog-img">
                        <img src="/img/blog-3.jpg" alt="Blog 3" />
                        <div className="date">
                          <span className="number">15</span>
                          <span className="txt">Dec</span>
                        </div>
                      </div>
                      <div className="ul-blog-txt">
                        <div className="ul-blog-infos">
                          <div className="ul-blog-info">
                            <span className="icon"><i className="flaticon-account" /></span>
                            <span className="text font-normal text-[14px] text-etGray">By Admin</span>
                          </div>
                          <div className="ul-blog-info">
                            <span className="icon"><i className="flaticon-price-tag" /></span>
                            <span className="text font-normal text-[14px] text-etGray">Donation</span>
                          </div>
                        </div>
                        <a href="blog-details.html" className="ul-blog-title">The sun and the sand makes beaches beautiful</a>
                        <a href="blog-details.html" className="ul-blog-btn">Read More <span className="icon"><i className="flaticon-next" /></span></a>
                      </div>
                    </div>
                  </div>

                  {/* single blog */}
                  <div className="swiper-slide">
                    <div className="ul-blog">
                      <div className="ul-blog-img">
                        <img src="/img/blog-1.jpg" alt="Blog 1" />
                        <div className="date">
                          <span className="number">15</span>
                          <span className="txt">Dec</span>
                        </div>
                      </div>
                      <div className="ul-blog-txt">
                        <div className="ul-blog-infos">
                          <div className="ul-blog-info">
                            <span className="icon"><i className="flaticon-account" /></span>
                            <span className="text font-normal text-[14px] text-etGray">By Admin</span>
                          </div>
                          <div className="ul-blog-info">
                            <span className="icon"><i className="flaticon-price-tag" /></span>
                            <span className="text font-normal text-[14px] text-etGray">Donation</span>
                          </div>
                        </div>
                        <a href="blog-details.html" className="ul-blog-title">The sun and the sand makes beaches beautiful</a>
                        <a href="blog-details.html" className="ul-blog-btn">Read More <span className="icon"><i className="flaticon-next" /></span></a>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* GALLERY SECTION START */}
      <div className="ul-gallery overflow-hidden ul-section-spacing mx-auto pt-0">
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
      </div>
      {/* GALLERY SECTION END */}
      <SwiperManager configs={swiperConfigs} />
    </>
  );
}
