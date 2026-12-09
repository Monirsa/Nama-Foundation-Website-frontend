import PixelWorldMap from "./BenifiMAP";

export default function Beneficiaries() {
  return (
    <section className="beneficiaries-section ul-section-spacing">
      <style jsx>{`
        .beneficiaries-section {
          background: linear-gradient(180deg, #ffffff 0%, #fafafa 100%);
          position: relative;
          overflow: hidden;
        }

        .beneficiaries-card {
          position: relative;
          overflow: hidden;
          border-radius: 34px;
          padding: clamp(35px, 4vw, 70px);
          background: linear-gradient(180deg, #ffffff 0%, #f8f9fc 100%);
          border: 1px solid rgba(18, 18, 53, 0.08);
          box-shadow: 0 20px 60px rgba(18, 18, 53, 0.08);
        }

        .beneficiaries-card::before {
          content: "";
          position: absolute;
          width: 360px;
          height: 360px;
          border-radius: 50%;
          background: rgba(221, 186, 58, 0.06);
          top: -160px;
          right: -140px;
        }

        .beneficiaries-card::after {
          content: "";
          position: absolute;
          width: 260px;
          height: 260px;
          border-radius: 50%;
          border: 2px solid rgba(221, 186, 58, 0.12);
          bottom: -120px;
          left: -100px;
        }

        .map-wrap {
          position: relative;
          z-index: 2;
          min-height: clamp(420px, 31vw, 560px);
          width: 100%;
          background: #ffffff;
          border: 1px solid rgba(18, 18, 53, 0.08);
          border-radius: 28px;
          padding: clamp(8px, 1vw, 16px);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 15px 45px rgba(18, 18, 53, 0.06);
        }

        .map-scale {
          width: 100%;
          transform: scale(1.18);
          transform-origin: center;
        }

        .map-vector {
          position: absolute;
          inset: 0;
          opacity: 0.08;
          pointer-events: none;
          z-index: -1;
        }

        .beneficiaries-content {
          position: relative;
          z-index: 2;
          color: #121235;
        }

        .beneficiaries-subtitle {
          display: inline-block;
          padding: 9px 22px;
          border-radius: 999px;
          background: rgba(221, 186, 58, 0.12);
          color: #ddba3a;
          font-weight: 800;
          margin-bottom: 22px;
          font-family: var(--font-quicksand);
        }

        .beneficiaries-title {
          color: #121235;
          font-family: var(--font-quicksand);
          font-size: clamp(38px, 3.6vw, 70px);
          font-weight: 900;
          line-height: 1.15;
          margin-bottom: 24px;
          transition: color 0.3s ease;
        }

        .beneficiaries-title:hover {
          color: #ddba3a;
        }

        .beneficiaries-line {
          width: 140px;
          height: 6px;
          border-radius: 999px;
          background: linear-gradient(90deg, #ddba3a, #faa019);
          margin-bottom: 28px;
        }

        .beneficiaries-text {
          color: #5f6475;
          font-size: clamp(16px, 1vw, 18px);
          line-height: 1.9;
          margin: 0;
        }

        @media (max-width: 991px) {
          .beneficiaries-card {
            padding: 28px;
            border-radius: 26px;
          }

          .map-wrap {
            min-height: 360px;
          }

          .map-scale {
            transform: scale(1.08);
          }

          .beneficiaries-content {
            text-align: center;
          }

          .beneficiaries-line {
            margin-left: auto;
            margin-right: auto;
          }
        }

        @media (max-width: 767px) {
          .map-wrap {
            min-height: 300px;
          }

          .map-scale {
            transform: scale(1);
          }
        }
      `}</style>

      <div className="ul-container">
        <div className="beneficiaries-card">
          <div className="row justify-content-between align-items-center gy-5">
            <div className="col-xl-7 col-lg-7">
              <div className="map-wrap">
                <div className="map-scale">
                  <PixelWorldMap />
                </div>

                <img
                  src="/img/donate-form-vector.svg"
                  alt="vector decoration"
                  className="map-vector"
                />
              </div>
            </div>

            <div className="col-xl-5 col-lg-5">
              <div className="beneficiaries-content">
                <span className="beneficiaries-subtitle">
                  Global Beneficiaries
                </span>

                <h2 className="beneficiaries-title">
                  Empowering Communities Worldwide
                </h2>

                <div className="beneficiaries-line" />

                <p className="beneficiaries-text">
                  From education and livelihoods to social cohesion, we channel
                  resources to people who need them most. Every grant is tracked,
                  audited, and reported with complete transparency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}