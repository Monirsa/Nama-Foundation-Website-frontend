// components/Partners.jsx
"use client";

import Image from "next/image";
import { useEffect } from "react";

const navy = "#121235";

// Partner logos data - you can replace these with actual logo paths
const partners = [
  { name: "UNHCR", logo: "/img/partners/unhcr.png" },
  { name: "IsDB", logo: "/img/partners/isdb.png" },
  { name: "YTB", logo: "/img/partners/ytb.png" },
  { name: "ICYF", logo: "/img/partners/icyf.png" },
  { name: "AVPN", logo: "/img/partners/avpn.png" },
  { name: "Bank Muamalat", logo: "/img/partners/bank-muamalat.png" },
  { name: "Dompet Dhuafa", logo: "/img/partners/dompet-dhuafa.png" },
  { name: "Amana Bank", logo: "/img/partners/amana-bank.png" },
  { name: "DirectAid", logo: "/img/partners/directaid.png" },
  { name: "NICE", logo: "/img/partners/nice.png" },
  { name: "NICE Kyrgyzstan", logo: "/img/partners/nice-kyrgyzstan.png" },
  { name: "INCEIF", logo: "/img/partners/inceif.png" },
  { name: "Albukhary University", logo: "/img/partners/albukhary.png" },
  { name: "IIUM", logo: "/img/partners/iium.png" },
  { name: "Al-Madinah University", logo: "/img/partners/almadinah.png" },
  { name: "UNIRAZAK", logo: "/img/partners/unirazak.png" },
  { name: "Taylor's Community", logo: "/img/partners/taylors.png" },
  { name: "Universitas Indonesia", logo: "/img/partners/ui.png" },
  { name: "Muslim University Morogoro", logo: "/img/partners/mum.png" },
  { name: "Ankara University", logo: "/img/partners/ankara.png" },
  { name: "Selçuk University", logo: "/img/partners/selcuk.png" },
  { name: "JSIT Indonesia", logo: "/img/partners/jsit.png" },
  { name: "Rumah Kepemimpinan", logo: "/img/partners/rumah-kepemimpinan.png" },
  { name: "Human Initiative", logo: "/img/partners/human-initiative.png" },
  { name: "Wafaa Indonesia", logo: "/img/partners/wafaa.png" },
  { name: "Pamoja Foundation", logo: "/img/partners/pamoja.png" },
  { name: "An-Nahl Trust", logo: "/img/partners/annahl.png" },
  { name: "KUEM", logo: "/img/partners/kuem.png" },
  { name: "TAMPRO", logo: "/img/partners/tampro.png" },
  { name: "Mugalim Foundation", logo: "/img/partners/mugalim.png" },
  { name: "RITE International", logo: "/img/partners/rite.png" },
  { name: "partner_1", logo: "/img/partners/partner_1.png" },

  { name: "Aka Jooluk", logo: "/img/partners/aka-jooluk.png" },
  { name: "Ala-Too University", logo: "/img/partners/ala-too.png" },
  {
    name: "Onukkön Kelechek Zashtary",
    logo: "/img/partners/onukkon-kelechek.png",
  },
  { name: "OshTU", logo: "/img/partners/oshtu.png" },
  { name: "UDEF", logo: "/img/partners/udef.png" },
  { name: "KGYUA", logo: "/img/partners/kgyua.png" },
  { name: "Hekima Ni Uhuru", logo: "/img/partners/hekima.png" },
  { name: "Pirac", logo: "/img/partners/pirac.png" },
  { name: "RCEC", logo: "/img/partners/rcec.png" },
  { name: "SALAM MALAYSIA", logo: "/img/partners/salam-malaysia.png" },
  { name: "HALUAN", logo: "/img/partners/haluan.png" },
  { name: "Rizq-ar-Rahman", logo: "/img/partners/rizq-ar-rahman.png" },
  { name: "SEJOHTERA", logo: "/img/partners/sejohtera.png" },
  { name: "dignity", logo: "/img/partners/dignity.png" },
  { name: "KINDNESS MALAYSIA", logo: "/img/partners/kindness-malaysia.png" },
  { name: "UAU LEMBAH PANTAI", logo: "/img/partners/uau-lembah-pantai.png" },
  { name: "IKRAM MUSLEH", logo: "/img/partners/ikram-musleh.png" },
  { name: "MyCARE", logo: "/img/partners/mycare.png" },
  { name: "move", logo: "/img/partners/move.png" },
  { name: "myHarapan", logo: "/img/partners/myharapan.png" },
  { name: "MRA Malaysian Relief Agency", logo: "/img/partners/mra.png" },
  { name: "AIESEC", logo: "/img/partners/aiesec.png" },
];

export default function PartnersPage() {
  return (
    <main>
      <section className="ul-breadcrumb ul-section-spacing Our-Partners-header">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">our partners</h2>
          <ul className="ul-breadcrumb-nav">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>
            <li>our partners</li>
          </ul>
        </div>
      </section>
      <section className="ul-section-spacing ul-inner-container">
        <style
          dangerouslySetInnerHTML={{
            __html: `
            @media (min-width: 640px) {
              .partner-logo {
                width: clamp(100px, 10vw, 180px) !important;
                max-width: none !important;
              }
            }
          `,
          }}
        />
        {/* Heading */}
        <div className="mb-12" style={{ textAlign: "center" }}>
          <h2
            className="ul-section-title"
            style={{
              textAlign: "center",
              color: navy,
              fontSize: "clamp(32px, 3.16vw, 60px)",
              fontWeight: 900,
              fontFamily: "var(--font-quicksand)",
              marginBottom: "clamp(20px, 2.1vw, 40px)",
            }}
          >
            Our Partners
          </h2>
          <div
            style={{
              height: "clamp(4px, 0.42vw, 6px)",
              width: "clamp(120px, 10.53vw, 200px)",
              backgroundColor: navy,
              margin: "0 auto",
              borderRadius: "999px",
            }}
          />
        </div>

        {/* Partners Grid */}
        <div className="flex justify-center w-full">
          <div
            className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 w-full"
            style={{
              gap: "clamp(20px, 2.5vw, 40px)",
              rowGap: "clamp(20px, 2.5vw, 40px)",
              columnGap: "clamp(20px, 2.5vw, 40px)",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {partners.map((partner, index) => (
              <div
                key={index}
                className="flex items-center justify-center mx-auto partner-logo"
                style={{
                  background: "var(--white)",
                  borderRadius: "50%",
                  width: "clamp(200px, 60vw, 250px)",
                  maxWidth: "250px",
                  aspectRatio: "1 / 1",
                  padding: "clamp(12px, 1.5vw, 24px)",
                  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.06)",
                  transition: "all 0.3s ease",
                  position: "relative",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(-5px) scale(1.05)";
                  e.currentTarget.style.boxShadow =
                    "0px 8px 30px rgba(0, 0, 0, 0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0px 4px 20px rgba(0, 0, 0, 0.06)";
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "clamp(12px, 1.5vw, 24px)",
                    left: "clamp(12px, 1.5vw, 24px)",
                    right: "clamp(12px, 1.5vw, 24px)",
                    bottom: "clamp(12px, 1.5vw, 24px)",
                    filter: "grayscale(100%) opacity(0.7)",
                    transition: "filter 0.3s ease",
                    borderRadius: "50%",
                    overflow: "hidden",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.filter = "grayscale(0%) opacity(1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.filter =
                      "grayscale(100%) opacity(0.7)";
                  }}
                >
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    fill
                    style={{
                      objectFit: "contain",
                    }}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 20vw, 14vw"
                    unoptimized
                    loading="eager"
                    priority={index < 12}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
