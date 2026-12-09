import Image from "next/image";
import Link from "next/link";

export function About() {
  return (
    <section
      className="ul-about ul-section-spacing wow animate__fadeInUp"
      style={{ position: "relative", overflow: "hidden" }}
    >
      <div className="ul-container" style={{ position: "relative", zIndex: 2 }}>
        <div className="row row-cols-md-2 row-cols-1 align-items-center gy-4 ul-about-row">
          <div className="col">
            <div className="ul-about-imgs">
              <div className="img-wrapper">
                <img
                  src="/img/about-img.jpg"
                  alt="Image"
                  className="img-about"
                />
              </div>
              <div className="ul-about-imgs-vectors">
                <img
                  src="/img/about-img-vector-1.svg"
                  alt="Image"
                  className="vector-1"
                />
                <img
                  src="/img/about-img-vector-2.svg"
                  alt="Image"
                  className="vector-2"
                />
              </div>
            </div>
          </div>

          <div className="col">
            <div className="ul-about-txt">
              <span className="ul-section-sub-title ul-section-sub-title--2">
                About Us
              </span>
              <h2 className="ul-section-title">About the foundation</h2>
              <p
                className="ul-section-descr"
                style={{
                  maxWidth: "100%",
                  height: "auto",
                  maxHeight: "none",
                  overflow: "visible",
                  whiteSpace: "normal",
                }}
              >
                NAMA Foundation is a non profit Company Limited by Guarantee
                registered in 2004 in Malaysia. NAMA is an international grant
                provider, envisioned to become the leader in grants for
                Sustainable Development. We believe that we can achieve that
                aspiration by empowering both the education sector and capacity
                building of civil society, focusing on youth development and
                volunteerism.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5"></div>

      <div className="ul-container" style={{ position: "relative", zIndex: 2 }}>
        <div className="row row-cols-md-2 row-cols-1 align-items-center gy-4 ul-about-row">
          <div className="col">
            <div className="ul-about-txt">
              <p
                className="ul-section-descr"
                style={{
                  maxWidth: "100%",
                  height: "auto",
                  maxHeight: "none",
                  overflow: "visible",
                  whiteSpace: "normal",
                }}
              >
                Based on our experience working in several countries since the
                incorporation and guided by our 5-year strategic plans, the
                Foundation remains focused and strives to be the initiator
                support for any assistance requested from beneficiaries to
                improve their well-being independently, consistent with our
                sustainability concept. NAMA hopes to be one of the catalysts
                for change, for the betterment of people, now and in the future!
              </p>

            </div>
          </div>

          <div className="col">
            <div className="ul-about-imgs">
              <div className="img-wrapper">
                <img
                  src="/img/about-img2.jpg"
                  alt="Image"
                  className="img-about"
                />
              </div>
              <div className="ul-about-imgs-vectors mt-10">
                <img
                  src="/img/about-img-vector-1.svg"
                  alt="Image"
                  className="vector-1"
                />
                <img
                  src="/img/about-img-vector-2.svg"
                  alt="Image"
                  className="vector-2"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="ul-about-vectors"
        style={{ position: "absolute", zIndex: 1, pointerEvents: "none" }}
      >
        <img src="/img/about-vector-1.png" alt="vector" className="vector-1" />
      </div>
    </section>
  );
}