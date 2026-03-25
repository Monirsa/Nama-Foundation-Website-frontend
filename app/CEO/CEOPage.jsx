import Link from "next/link";

export function CEOPage() {
  return (
    <section className="ul-breadcrumb ul-section-spacing CEO-header">
      <div className="ul-container">
        <h2 className="ul-breadcrumb-title pt-5">CEO Message</h2>
        <ul className="ul-breadcrumb-nav">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <span className="separator">
              <i className="flaticon-right"></i>
            </span>
          </li>
          <li>CEO Message</li>
        </ul>
        <div className="ul-contact-map">
          
        </div>
      </div>
    </section>
  );
}
