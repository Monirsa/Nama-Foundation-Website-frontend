import Link from "next/link";

export function AboutPage(){
    return (
         <section className="ul-breadcrumb ul-section-spacing">
            <div className="ul-container">
                <h2 className="ul-breadcrumb-title">About Us</h2>
                <ul className="ul-breadcrumb-nav">
                    <li><Link href="/">Home</Link></li>
                    <li><span className="separator"><i className="flaticon-right"></i></span></li>
                    <li>About Us</li>
                </ul>
            </div>
        </section>
    )
}