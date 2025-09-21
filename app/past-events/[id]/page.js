// import { notFound } from "next/navigation";

// type Product = {
//   id: string;
//   name: string;
//   description: string;
// };

// async function getProduct(id: string): Promise<Product | null> {
//   const res = await fetch(`https://api.example.com/products/${id}`, {
//     // ISR: revalidate this page every 10 minutes (or remove for SSR)
//     next: { revalidate: 600 },
//   });

//   if (res.status === 404) return null;
//   if (!res.ok) throw new Error("Failed to fetch product");

//   return res.json();
// }

// export default async function ProductPage({
//   params,
// }: { params: { id: string } }) {
//   const product = await getProduct(params.id);

//   if (!product) return notFound();

'use client';


import 'swiper/css';
import SwiperManager from '../../js/SwiperManager';

export default function EventPage() {
  const swiperConfigs = [
    {
      selector: '.ul-project-details-img-slider',
      options: {
        slidesPerView: 1,
        loop: true,
        autoplay: {
          delay: 3000,
          disableOnInteraction: false,
        },
        navigation: {
          nextEl: '.ul-project-details-slider-nav .next',
          prevEl: '.ul-project-details-slider-nav .prev',
        },
      },
    },
  ];

  return (
    <main className="overflow-hidden">
      {/* <!-- BREADCRUMBS SECTION START --> */}
      <section className="ul-breadcrumb ul-section-spacing">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Project Details</h2>
          <ul className="ul-breadcrumb-nav">
            <li><a href="index.html">Home</a></li>
            <li><span className="separator"><i className="flaticon-right"></i></span></li>
            <li>Project Details</li>
          </ul>
        </div>
      </section>
      {/* <!-- BREADCRUMBS SECTION END --> */}

      <div className="ul-container ul-section-spacing">
        {/* Swiper Project Slider */}
        <div className="ul-project-details-img-slider swiper">
          <div className="swiper-wrapper">
            {/* single slide */}
            <div className="swiper-slide">
              <div>
                <img src="/img/project-details-img-1.jpg" alt="Image" />
              </div>
            </div>
            {/* single slide */}
            <div className="swiper-slide">
              <div>
                <img src="/img/project-details-img-1.jpg" alt="Image" />
              </div>
            </div>
            {/* single slide */}
            <div className="swiper-slide">
              <div>
                <img src="/img/project-details-img-1.jpg" alt="Image" />
              </div>
            </div>
          </div>

          <div className="ul-project-details-slider-nav ul-slider-nav">
            <button className="prev"><i className="flaticon-back"></i></button>
            <button className="next"><i className="flaticon-next"></i></button>
          </div>
        </div>

        <div className="row gx-5 gy-4 flex-column-reverse flex-lg-row">
          {/* event details content */}
          <div className="col-md-8">
            <div className="ul-event-details">
              <h2 className="ul-event-details-title">Child trouble & care</h2>
              <p className="ul-event-details-descr">
                Netus lorem rutrum arcu dignissim at sit morbi phasellus nascetur eget potenti vestibulum is cras.
              </p>
              <p>
                Netus lorem rutrum arcu dignissim at sit morbi phasellus nascetur eget potenti vestibulum is cras.
              </p>

              <h3 className="ul-event-details-inner-title">Challenge & Solution </h3>
              <p className="ul-event-details-descr">
                Future, as it seeks to lead the industry in technological innovation...
              </p>

              <h3 className="ul-event-inner-title">Final Result</h3>
              <p>
                For almost 50 years Leighton Asia, one of the region’s largest and most respected construc companies...
              </p>
            </div>
          </div>

          {/* sidebar */}
          <div className="col-md-4">
            <div className="ul-project-details-infos">
              <h4 className="ul-project-details-infos-title">Project Information</h4>
              <ul className="ul-project-details-infos-list">
                <li><span className="key">CATEGORY</span>: <span className="value">Business, Marketing</span></li>
                <li><span className="key">AUTHOR</span>: <span className="value">Athena Jones</span></li>
                <li><span className="key">TAGS</span>: <span className="value">Data Masters</span></li>
                <li><span className="key">COST</span>: <span className="value">USD 1,50,499</span></li>
                <li><span className="key">DATE</span>: <span className="value">25 February, 2024</span></li>
              </ul>

              <div className="ul-footer-socials ul-project-details-infos-shares">
                <a href="#"><i className="flaticon-facebook"></i></a>
                <a href="#"><i className="flaticon-twitter"></i></a>
                <a href="#"><i className="flaticon-linkedin-big-logo"></i></a>
                <a href="#"><i className="flaticon-youtube"></i></a>
              </div>
            </div>
          </div>
        </div>

        {/* project navigation */}
        <div className="ul-project-details-nav">
          <a href="#"><i className="flaticon-back"></i> <span>Previous Project</span></a>
          <a href="#"><i className="flaticon-next"></i> <span>Next Project</span></a>
        </div>
      </div>

      {/* SwiperManager init */}
      <SwiperManager configs={swiperConfigs} />
    </main>
  );
}
