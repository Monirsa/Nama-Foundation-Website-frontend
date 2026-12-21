"use client";

// Organisations NAMA works with most closely. Shown above the full
// partner grid on /our-partner. Add a `href` to make a card a link.
const coPartners = [
  {
    name: "EAI",
    fullName: "Education Aid International",
    logo: "/img/co-partners/eai.png",
    href: "https://eaifoundation.org",
  },
  {
    name: "NICE Global",
    fullName: "NAMA Integrated Center for Excellence",
    logo: "/img/co-partners/nice-global.png",
    href: "https://niceglobalimpact.org/",
  },
  {
    name: "Globerse",
    fullName: "Scholarship management",
    logo: "/img/globerse.jpg",
    href: "https://globerse.org/",
  },
];

function Card({ partner }) {
  const body = (
    <>
      <span className="cp-logo">
        <img src={partner.logo} alt={`${partner.name} logo`} loading="lazy" />
      </span>
      <span className="cp-name">{partner.name}</span>
      <span className="cp-full">{partner.fullName}</span>
      {partner.href && <span className="cp-visit">Visit website ↗</span>}
    </>
  );

  return partner.href ? (
    <a
      className="cp-card"
      href={partner.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {body}
    </a>
  ) : (
    <div className="cp-card">{body}</div>
  );
}

export default function CoPartners() {
  return (
    <section className="cp-section">
      <div className="cp-head">
        <h2 className="cp-title">Our Co-Partners</h2>
        <div className="cp-bar" />
        <p className="cp-intro">
          The organisations we build and deliver our programmes with.
        </p>
      </div>

      <div className="cp-grid">
        {coPartners.map((p) => (
          <Card key={p.name} partner={p} />
        ))}
      </div>

      <style jsx>{`
        .cp-section {
          margin-bottom: clamp(60px, 6vw, 110px);
        }
        .cp-head {
          text-align: center;
          margin-bottom: clamp(30px, 3vw, 50px);
        }
        .cp-title {
          color: #000;
          font-size: clamp(32px, 3.16vw, 60px);
          font-weight: 900;
          font-family: var(--font-quicksand);
          margin: 0 0 clamp(20px, 2.1vw, 40px);
          transition: color 0.3s ease;
        }
        .cp-title:hover {
          color: var(--ul-primary);
        }
        .cp-bar {
          height: clamp(4px, 0.42vw, 6px);
          width: clamp(120px, 10.53vw, 200px);
          background: linear-gradient(90deg, #ddba3a, #faa019);
          margin: 0 auto;
          border-radius: 999px;
        }
        .cp-intro {
          margin: 18px auto 0;
          max-width: 560px;
          color: #555;
          font-size: 17px;
        }
        .cp-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(16px, 1.6vw, 28px);
          max-width: 960px;
          margin: 0 auto;
        }
        @media (max-width: 640px) {
          .cp-grid {
            grid-template-columns: 1fr;
            max-width: 340px;
          }
        }
      `}</style>

      <style jsx global>{`
        .cp-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          background: #fff;
          border: 1px solid rgba(221, 186, 58, 0.25);
          border-radius: 22px;
          padding: clamp(18px, 1.6vw, 28px) 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
          color: inherit;
          text-decoration: none;
          transition: transform 0.3s ease, box-shadow 0.3s ease,
            border-color 0.3s ease;
        }
        a.cp-card:hover,
        a.cp-card:focus-visible {
          transform: translateY(-5px);
          box-shadow: 0 10px 35px rgba(18, 18, 53, 0.13);
          border-color: rgba(221, 186, 58, 0.6);
        }
        a.cp-card:focus-visible {
          outline: 3px solid #ddba3a;
          outline-offset: 3px;
        }
        .cp-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: clamp(90px, 8vw, 130px);
          margin-bottom: 14px;
        }
        .cp-logo img {
          max-width: 85%;
          max-height: 100%;
          object-fit: contain;
        }
        .cp-name {
          font-family: var(--font-quicksand);
          font-weight: 800;
          font-size: clamp(17px, 1.2vw, 21px);
          color: #121235;
        }
        .cp-full {
          margin-top: 4px;
          font-size: 14px;
          color: #666;
          line-height: 1.4;
        }
        .cp-visit {
          margin-top: 12px;
          font-size: 14px;
          font-weight: 700;
          color: #c99a12;
        }
      `}</style>
    </section>
  );
}
