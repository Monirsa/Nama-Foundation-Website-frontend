import PixelWorldMap from "./BenifiMAP";

export default function Beneficiaries() {
  return (
    <section className="ul-section-spacing">
      <div className="ul-container">
        <div className="ul-donate-form-section overflow-hidden">
          <div className="row justify-content-between align-items-center gy-5">
            <div className="col-lg-6 position-relative" style={{ zIndex: 1 }}>
              <PixelWorldMap />
              <img
                src="/img/donate-form-vector.svg"
                alt="vector decoration"
                className="ul-donate-form-vector"
                style={{ inset: 0, opacity: 0.45 }}
              />
            </div>

            <div className="col-xl-5 col-lg-6 text-white space-y-4">
              <span className="ul-section-sub-title text-white">
                Global Beneficiaries
              </span>
              <h2 className="ul-section-title text-white mb-3">
                Empowering Communities Worldwide
              </h2>
              <p className="text-white-80 mb-4">
                From education and livelihoods to social cohesion, we channel
                resources to people who need them most. Every grant is tracked,
                audited, and reported with complete transparency.
              </p>

              <div className="mt-4 d-flex gap-3 flex-wrap">
              
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
