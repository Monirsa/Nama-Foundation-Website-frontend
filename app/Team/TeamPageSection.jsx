import Link from "next/link";


export  default  function TeamPageSection() {
  return (
    <>
      <section className="ul-breadcrumb ul-section-spacing">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Our Team</h2>
          <ul className="ul-breadcrumb-nav">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>
            <li>Our Team</li>
          </ul>
        </div>
      </section>
    </>
  );
}
