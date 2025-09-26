import PixelWorldMap from "./BenifiMAP";

export default function Beneficiaries() {
  return (
    <div className="ul-section-spacing">
      <div className="ul-container">
        <div className="ul-donate-form-section">
          <div className="row justify-content-between align-items-center">
            {/* left column */}
            <div
              className="col-lg-6 position-relative"
            //   style={{ padding: "0 24px", zIndex: 1 }}
            >
              <PixelWorldMap />
              <img
                src="/img/donate-form-vector.svg"
                alt="vector"
                className="ul-donate-form-vector"
                style={{ zIndex: 0, position: "absolute", inset: 0 }}
              />
            </div>

            {/* right column */}
            <div className="col-xl-5 col-lg-6">
              <div className="ul-donate-form-section-txt">
                <h2 className="ul-section-title text-white">Our Benefisiraies</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
