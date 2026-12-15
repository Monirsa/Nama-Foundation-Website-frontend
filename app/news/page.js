import Link from "next/link";
import NewsGrid from "./NewsGrid";

export const metadata = {
  title: "News | NAMA Foundation",
  description:
    "Announcements and the latest updates from NAMA Foundation on Facebook, Instagram and YouTube.",
};

export default function NewsPage() {
  return (
    <main>
      {/* Page banner, same as the other pages (.ul-breadcrumb + a *-header image) */}
      <section className="ul-breadcrumb ul-section-spacing News-header">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">News</h2>

          <ul className="ul-breadcrumb-nav">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>
            <li>News</li>
          </ul>
        </div>
      </section>

      <section
        className="ul-section-spacing"
        style={{ paddingTop: "clamp(30px, 3vw, 50px)" }}
      >
        <div className="ul-container">
          <NewsGrid />
        </div>
      </section>
    </main>
  );
}
