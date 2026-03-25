import Link from "next/link";

export function AboutPage(){
    return (
         <section className="ul-breadcrumb ul-section-spacing AboutUS-header">
            <div className="ul-container">
                <h2 className="ul-breadcrumb-title">Overview</h2>
                <ul className="ul-breadcrumb-nav">
                    <li><Link href="/">Home</Link></li>
                    <li><span className="separator"><i className="flaticon-right"></i></span></li>
                    <li>Overview</li>
                </ul>
            </div>
        </section>
    )
}