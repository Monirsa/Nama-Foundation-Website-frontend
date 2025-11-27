"use client";

import Link from "next/link";
import Image from "next/image";
import Header from "./shared/Header";
import { Footer } from "./shared/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        {/* BREADCRUMBS SECTION START */}
        <section className="ul-breadcrumb ul-section-spacing">
          <div className="ul-container">
            <h2 className="ul-breadcrumb-title">Error</h2>
            <ul className="ul-breadcrumb-nav">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <span className="separator">
                  <i className="flaticon-right"></i>
                </span>
              </li>
              <li>Error</li>
            </ul>
          </div>
        </section>
        {/* BREADCRUMBS SECTION END */}

        <section className="ul-404 ul-section-spacing text-center">
          <div className="ul-404-container">
            <div
              className="ul-404-img"
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                margin: "0 auto",
              }}
            >
              <Image
                src="/img/404-not-found.png"
                alt="404 Error Image"
                width={500}
                height={400}
                style={{ maxWidth: "100%", height: "auto", display: "block" }}
              />
            </div>
            <h2 className="ul-section-title">
              Oops! Somethings Went Wrong Please Try Again Later
            </h2>
            <p>
              Sorry about that, but the page you looking is not available now
            </p>
            <Link href="/" className="ul-btn">
              <i className="flaticon-fast-forward-double-right-arrows-symbol"></i>{" "}
              Back to Home
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
