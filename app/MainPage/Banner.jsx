import Image from "next/image";
import style from "../styles/style.css";
export default function Banner() {
  return (
    <section className="ul-banner">
      <div className="ul-banner-container">
        <div className="row gy-4 row-cols-lg-2 row-cols-1 align-items-center flex-column-reverse flex-lg-row">
          {/* <!-- banner text --> */}
          <div className="col">
            <div className="ul-banner-txt">
              <div className="wow animate__fadeInUp">
                <span className="ul-banner-sub-title ul-section-sub-title">
                  Change The World Together
                </span>
                <h1 className="ul-banner-title">
                  For The People & Cause You Care About
                </h1>
                <p className="ul-banner-descr">
                  It is a long established fact that a reader will be distracted
                  lorem the readable content of a page when looking at layout
                  the point lorem established fact that It is a long established
                </p>
                <div className="ul-banner-btns">
                  <a href="donations.html" className="ul-btn">
                    <i className="flaticon-fast-forward-double-right-arrows-symbol"></i>{" "}
                    Make Donation
                  </a>

                  <div className="ul-banner-stat">
                    <div className="imgs">
                      <img src="/img/user-1.png" alt="Person" />
                      <img src="/img/user-3.png" alt="Person" />
                      <img src="/img/user-2.png" alt="Person" />
                      <span className="number">2.M</span>
                    </div>
                    <span className="txt">Active donors</span>
                  </div>
                </div>
              </div>

              <img
                src="/img/vector-img.png"
                alt="Vector"
                className="ul-banner-txt-vector"
              />
            </div>
          </div>

          {/* <!-- img --> */}
          <div className="col align-self-start">
            <div className="ul-banner-img">
              <div className="img-wrapper">
                <img src="/img/banner-img.png" alt="Banner Image" />

                <div className="ul-banner-img-vectors">
                  <img
                    src="/img/banner-img-vector-1.png"
                    alt="vector"
                    className="vector-1 wow animate__fadeInRight"
                  />
                  <img
                    src="/img/banner-img-vector-2.png"
                    alt="vector"
                    className="vector-2 wow animate__fadeInDown"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// import Image from "next/image";
// export default function Banner() {
//   return (
//     <section className="ul-banner">
//       <div className="ul-banner-container">
//         <div className="row gy-4 row-cols-lg-2 row-cols-1 align-items-center flex-column-reverse flex-lg-row">
//           {/* <!-- banner text --> */}
//           <div className="col">
//             <div className="ul-banner-txt">
//               <div className="wow animate__fadeInUp">
//                 <span className="ul-banner-sub-title ul-section-sub-title">
//                   Change The World Together
//                 </span>
//                 <h1 className="ul-banner-title">
//                   For The People & Cause You Care About
//                 </h1>
//                 <p className="ul-banner-descr">
//                   It is a long established fact that a reader will be distracted
//                   lorem the readable content of a page when looking at layout
//                   the point lorem established fact that It is a long established
//                 </p>
//                 <div className="ul-banner-btns">
//                   <a href="donations.html" className="ul-btn">
//                     <i className="flaticon-fast-forward-double-right-arrows-symbol"></i>{" "}
//                     Make Donation
//                   </a>

//                   <div className="ul-banner-stat">
//                     <div className="imgs">
//                       <Image
//                         src="../../public/img/user-1.png"
//                         width={0}
//                         height={0}
//                         sizes="100vw"
//                         alt="Person"
//                       />
//                       <Image
//                         width={0}
//                         height={0}
//                         sizes="100vw"
//                         src="../../public/img/user-3.png"
//                         alt="Person"
//                       />
//                       <Image
//                         width={0}
//                         height={0}
//                         sizes="100vw"
//                         src="../../public/img/user-2.png"
//                         alt="Person"
//                       />
//                       <span className="number">2.M</span>
//                     </div>
//                     <span className="txt">Active donors</span>
//                   </div>
//                 </div>
//               </div>

//               <Image
//                 width={0}
//                 height={0}
//                 sizes="100vw"
//                 src="../../public/img/vector-img.png"
//                 alt="Vector"
//                 className="ul-banner-txt-vector"
//               />
//             </div>
//           </div>

//           {/* <!-- img --> */}
//           <div className="col align-self-start">
//             <div className="ul-banner-img">
//               <div className="img-wrapper">
//                 <Image
//                   width={0}
//                   height={0}
//                   sizes="100vw"
//                   src="../../public/img/banner-img.png"
//                   alt="Banner Image"
//                 />

//                 <div className="ul-banner-img-vectors">
//                   <Image
//                     width={0}
//                     height={0}
//                     sizes="100vw"
//                     src="../../public/img/banner-img-vector-1.png"
//                     alt="vector"
//                     className="vector-1 wow animate__fadeInRight"
//                   />
//                   <Image
//                     width={0}
//                     height={0}
//                     sizes="100vw"
//                     src="../../public/img/banner-img-vector-2.png"
//                     alt="vector"
//                     className="vector-2 wow animate__fadeInDown"
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
