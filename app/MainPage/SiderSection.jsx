import Image from "next/image";

export  function SiderSection(){
    return (
        <div className="ul-sidebar">
        {/* <!-- header --> */}
        <div className="ul-sidebar-header">
            <div className="ul-sidebar-header-logo">
                <a href="index.html">
                    {/* <Image src="/img/logo.svg" width={100} height={100} alt="logo" className="logo"/> */}
                </a>
            </div>
            {/* <!-- sidebar closer --> */}
            <button className="ul-sidebar-closer"><i className="flaticon-close"></i></button>
        </div>

        <div className="ul-sidebar-header-nav-wrapper d-block d-lg-none"></div>


        {/* <!-- sidebar footer --> */}
        <div className="ul-sidebar-footer">
            <span className="ul-sidebar-footer-title">Follow us</span>

            <div className="ul-sidebar-footer-social">
                <a href="#"><i className="flaticon-facebook"></i></a>
                <a href="#"><i className="flaticon-twitter"></i></a>
                <a href="#"><i className="flaticon-instagram"></i></a>
                <a href="#"><i className="flaticon-youtube"></i></a>
            </div>
        </div>
    </div>
    )
}