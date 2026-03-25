import Link from "next/link";


export  default  function TrusteesPage() {
  return (
    
      <section className="ul-breadcrumb ul-section-spacing Trustees-header">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Board of Trustees</h2>
          <ul className="ul-breadcrumb-nav">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span className="separator">
                <i className="flaticon-right"></i>
              </span>
            </li>
            <li>Board of Trustees​</li>
          </ul>
        </div>
      </section>
  );
}
