"use client";

import Image from "next/image";

const navy = "#121235";

export default function ScholarshipHome() {
  return (
    <>
      {/* BREADCRUMBS SECTION START */}
      <section className="ul-breadcrumb ul-section-spacing Scholarship-header">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Scholarship</h2>
          <ul className="ul-breadcrumb-nav">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>
            <li>Scholarship</li>
          </ul>
        </div>
      </section>

      {/* Scholarship Section */}
      <section
        className="ul-section-spacing ul-inner-container"
        style={{ background: "transparent" }}
      >
        {/* Subtitle */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "clamp(10px, 1vw, 20px)",
          }}
        >
          <p
            style={{
              fontSize: "clamp(14px, 1.2vw, 18px)",
              color: navy,
              fontFamily: "var(--font-quicksand)",
              fontWeight: 500,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            NAMA Foundation Joint Scholarship Program
          </p>
        </div>

        {/* Main Heading */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "clamp(40px, 4vw, 80px)",
          }}
        >
          <h1
            style={{
              fontSize: "clamp(36px, 4.5vw, 80px)",
              fontWeight: 900,
              color: navy,
              fontFamily: "var(--font-quicksand)",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
            }}
          >
            Your Career Path Begins Here
          </h1>
        </div>

        {/* Image Section - Centered */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "clamp(50px, 5vw, 100px)",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "clamp(600px, 70vw, 900px)",
              height: "clamp(400px, 45vw, 650px)",
              borderRadius: "0",
              overflow: "hidden",
            }}
          >
            <Image
              src="/img/scholarship-group.png"
              alt="NAMA Foundation Scholarship Students"
              fill
              style={{
                objectFit: "contain",
              }}
              sizes="(max-width: 1024px) 100vw, 70vw"
            />
          </div>
        </div>

        {/* Text Content Section - Centered */}
        <div
          style={{
            maxWidth: "clamp(600px, 70vw, 900px)",
            margin: "0 auto",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(28px, 3vw, 56px)",
              fontWeight: 900,
              color: navy,
              fontFamily: "var(--font-quicksand)",
              marginBottom: "clamp(30px, 3vw, 50px)",
              lineHeight: 1.3,
              textAlign: "center",
              letterSpacing: "-0.01em",
            }}
          >
            Exciting Developments: Collaborative Scholarship Initiative
          </h2>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "clamp(20px, 2vw, 30px)",
            }}
          >
            <p
              style={{
                fontSize: "clamp(16px, 1.4vw, 22px)",
                lineHeight: 1.9,
                color: "var(--ul-black)",
                fontFamily: "var(--font-quicksand)",
                textAlign: "center",
                fontWeight: 400,
              }}
            >
              NAMA Foundation is delighted to announce a strategic collaboration
              with key agencies, forging partnerships to create impactful
              scholarship opportunities for students.
            </p>

            <p
              style={{
                fontSize: "clamp(16px, 1.4vw, 22px)",
                lineHeight: 1.9,
                color: "var(--ul-black)",
                fontFamily: "var(--font-quicksand)",
                textAlign: "center",
                fontWeight: 400,
              }}
            >
              Our mission is clear: break down financial barriers and open up
              new pathways to academic success. Through this collaborative
              effort, we've joined forces with like-minded organizations who
              share our passion for education. Together, we aspire to make a
              significant difference in the lives of deserving students,
              ensuring they have the support required to pursue their
              educational aspirations.
            </p>

            <p
              style={{
                fontSize: "clamp(16px, 1.4vw, 22px)",
                lineHeight: 1.9,
                color: "var(--ul-black)",
                fontFamily: "var(--font-quicksand)",
                textAlign: "center",
                fontWeight: 400,
              }}
            >
              Join us on this transformative journey toward a brighter future.
              NAMA Foundation, in tandem with our partner agencies, is dedicated
              to empowering the next generation through accessible education.
              Explore our website to learn more about our collaborative
              scholarship initiative and how you can contribute to building a
              stronger, more educated community.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
