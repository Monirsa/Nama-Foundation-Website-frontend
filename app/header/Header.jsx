// components/Header.jsx
"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Header() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const navRoot = document.querySelector(".ul-header-nav");
    const sidebar = document.querySelector(".ul-sidebar");
    const sidebarOpener = document.querySelector(".ul-header-sidebar-opener");
    const sidebarCloser = document.querySelector(".ul-sidebar-closer");

    const mobileMenuContent = document.querySelector(
      ".to-go-to-sidebar-in-mobile"
    );
    const mobileWrapper = document.querySelector(
      ".ul-sidebar-header-nav-wrapper"
    );
    const desktopWrapper = document.querySelector(".ul-header-nav-wrapper");

    const searchOpener = document.querySelector(".ul-header-search-opener");
    const searchCloser = document.querySelector(".ul-search-closer");
    const searchWrapper = document.querySelector(".ul-search-form-wrapper");

    const stickyHeader = document.querySelector(".to-be-sticky");

    const moveMenu = () => {
      if (!mobileMenuContent || !mobileWrapper || !desktopWrapper) return;
      if (window.innerWidth < 992) {
        if (mobileMenuContent.parentElement !== mobileWrapper) {
          mobileWrapper.appendChild(mobileMenuContent);
        }
      } else {
        if (mobileMenuContent.parentElement !== desktopWrapper) {
          desktopWrapper.appendChild(mobileMenuContent);
        }
      }
    };

    // Init + resize
    moveMenu();
    const onResize = () => moveMenu();
    window.addEventListener("resize", onResize);

    // Sidebar
    const openSidebar = () => sidebar?.classList.add("active");
    const closeSidebar = () => sidebar?.classList.remove("active");
    sidebarOpener?.addEventListener("click", openSidebar);
    sidebarCloser?.addEventListener("click", closeSidebar);

    // Mobile submenu (click on buttons inside .has-sub-menu)
    const onNavClick = (e) => {
      if (window.innerWidth >= 992) return;
      const btn = e.target.closest(".has-sub-menu > button");
      if (!btn) return;
      btn.parentElement.classList.toggle("active");
    };
    navRoot?.addEventListener("click", onNavClick);

    // Search overlay
    const openSearch = () => searchWrapper?.classList.add("active");
    const closeSearch = () => searchWrapper?.classList.remove("active");
    searchOpener?.addEventListener("click", openSearch);
    searchCloser?.addEventListener("click", closeSearch);

    // Sticky header
    const onScroll = () => {
      if (!stickyHeader) return;
      if (window.scrollY > 80) stickyHeader.classList.add("sticky");
      else stickyHeader.classList.remove("sticky");
    };
    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      navRoot?.removeEventListener("click", onNavClick);
      sidebarOpener?.removeEventListener("click", openSidebar);
      sidebarCloser?.removeEventListener("click", closeSidebar);
      searchOpener?.removeEventListener("click", openSearch);
      searchCloser?.removeEventListener("click", closeSearch);
    };
  }, []);

  return (
    <header className="ul-header">
      <div className="ul-header-bottom to-be-sticky">
        <div className="ul-header-bottom-wrapper ul-header-container">
          {/* LOGO */}
          <div className="logo-container">
            <Link href="/" className="d-inline-block" aria-label="Go home">
              <img src="/img/logo.png" alt="logo" className="logo" />
            </Link>
          </div>

          {/* NAVIGATION (desktop wrapper) */}
          <div className="ul-header-nav-wrapper">
            <div className="to-go-to-sidebar-in-mobile">
              <nav className="ul-header-nav">
                <div className="has-sub-menu">
                  <a type="button">About Us</a>
                  <div className="ul-header-submenu">
                    <ul>
                      <li>
                        <Link href="/AboutUS">Overview</Link>
                      </li>
                      <li>
                        <Link href="/Team">Our Team</Link>
                      </li>
                      <li>
                        <Link href="/Team/Trustees">Board of Trustees</Link>
                      </li>
                      <li>
                        <Link href="/CEO">CEO Message</Link>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="has-sub-menu">
                  <a type="button">Sector</a>
                  <div className="ul-header-submenu">
                    <ul>
                      <li>
                        <Link href="/services">Education Sector</Link>
                      </li>
                      <li>
                        <Link href="/services/details">Third Sector</Link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="has-sub-menu">
                  <a type="button">Event</a>
                  <div className="ul-header-submenu">
                    <ul>
                      <li>
                        <Link href="/events">Upcoming Events</Link>
                      </li>
                      <li>
                        <Link href="/events/details">Our Events</Link>
                      </li>
                      <li>
                        <Link href="/events/details">Archive</Link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="has-sub-menu">
                  <a type="button">Partners</a>
                  <div className="ul-header-submenu">
                    <ul>
                      <li>
                        <Link href="/donations">Our Partners</Link>
                      </li>
                      <li>
                        <Link href="/donations/details">Potential Partner</Link>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="has-sub-menu">
                  <a type="button">Application</a>
                  <div className="ul-header-submenu">
                    <ul>
                      <li>
                        <Link href="/services">Scholarship </Link>
                        
                      </li>
                      <li>
                        <Link href="/services/details">Fund</Link>
                      </li>
                      <li>
                        <Link href="/projects">Grant</Link>
                      </li>
                      <li>
                        <Link href="/projects/details">NAMA Index</Link>
                      </li>
                    </ul>
                  </div>
                </div>

                <Link href="/contact">Volunteer</Link>
                <Link href="/contact">NIJED</Link>
                <Link href="/contact">Publications</Link>

                <Link href="/contact">Contact</Link>
              </nav>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="ul-header-actions">
            <button
              className="ul-header-search-opener"
              aria-label="Open search"
            >
              <i className="flaticon-search"></i>
            </button>

            <Link href="/join" className="ul-btn d-sm-inline-flex d-none">
              <i className="flaticon-fast-forward-double-right-arrows-symbol"></i>
              &nbsp;Join With us
            </Link>

            <button
              className="ul-header-sidebar-opener d-lg-none d-inline-flex"
              aria-label="Open sidebar"
            >
              <i className="flaticon-menu"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar (target for moved nav) */}
      <aside className="ul-sidebar">
        <div className="ul-sidebar-inner">
          <button className="ul-sidebar-closer" aria-label="Close sidebar">
            <i className="flaticon-close"></i>
          </button>
          <div className="ul-sidebar-header-nav-wrapper"></div>
        </div>
      </aside>

      {/* Search Overlay
      <div className="ul-search-form-wrapper" >
        <div className="ul-search-form-inner">
          <button className="ul-search-closer" aria-label="Close search">
            <i className="flaticon-close"></i>
          </button>
          <form className="ul-search-form" onSubmit={(e) => e.preventDefault()}>
            <div className="ul-search-row">
              <select id="ul-header-search-category" defaultValue="all">
                <option value="all">All</option>
                <option value="news">News</option>
                <option value="events">Events</option>
                <option value="blog">Blog</option>
              </select>
              <input type="text" placeholder="Search…" />
              <button type="submit" className="ul-btn">
                <i className="flaticon-search"></i>
              </button>
            </div>
          </form>
        </div>
      </div> */}
    </header>
  );
}

// "use client";

// import Link from "next/link";
// import Image from "next/image";

// export default function Header() {
//   return (
//     <header className="ul-header">
//       <div className="ul-header-bottom to-be-sticky">
//         <div className="ul-header-bottom-wrapper ul-header-container">
//           {/* LOGO */}
//           <div className="logo-container">
//             <a href="/" className="d-inline-block" aria-label="Go home">
//               <img src="/img/logo.png" alt="logo" className="logo" />
//             </a>
//           </div>

//           {/* NAVIGATION */}
//           <div className="ul-header-nav-wrapper">
//             <div className="to-go-to-sidebar-in-mobile">
//               <nav className="ul-header-nav">
//                 <div className="has-sub-menu">
//                   <button type="button">Home</button>
//                   <div className="ul-header-submenu">
//                     <ul>
//                       <li>
//                         <a href="/">Home 1</a>
//                       </li>
//                       <li>
//                         <Link href="/home-2">Home 2</Link>
//                       </li>
//                     </ul>
//                   </div>
//                 </div>

//                 <Link href="/about">About</Link>

//                 <div className="has-sub-menu">
//                   <button type="button">Pages</button>
//                   <div className="ul-header-submenu">
//                     <ul>
//                       <li>
//                         <Link href="/services">Services</Link>
//                       </li>
//                       <li>
//                         <Link href="/services/details">Service Details</Link>
//                       </li>
//                       <li>
//                         <Link href="/projects">Projects</Link>
//                       </li>
//                       <li>
//                         <Link href="/projects/details">Project Details</Link>
//                       </li>
//                       <li>
//                         <Link href="/team">Team</Link>
//                       </li>
//                       <li>
//                         <Link href="/team/details">Team Member Details</Link>
//                       </li>
//                       <li>
//                         <Link href="/pricing">Pricing Plans</Link>
//                       </li>
//                       <li>
//                         <Link href="/faq">FAQs</Link>
//                       </li>
//                       <li>
//                         <Link href="/404">404</Link>
//                       </li>
//                     </ul>
//                   </div>
//                 </div>

//                 <div className="has-sub-menu">
//                   <button type="button">Donation</button>
//                   <div className="ul-header-submenu">
//                     <ul>
//                       <li>
//                         <Link href="/donations">Donation Listing</Link>
//                       </li>
//                       <li>
//                         <Link href="/donations/details">Donation Details</Link>
//                       </li>
//                     </ul>
//                   </div>
//                 </div>

//                 <div className="has-sub-menu">
//                   <button type="button">Event</button>
//                   <div className="ul-header-submenu">
//                     <ul>
//                       <li>
//                         <Link href="/events">Events</Link>
//                       </li>
//                       <li>
//                         <Link href="/events/details">Event Details</Link>
//                       </li>
//                     </ul>
//                   </div>
//                 </div>

//                 <div className="has-sub-menu">
//                   <button type="button">Blog</button>
//                   <div className="ul-header-submenu">
//                     <ul>
//                       <li>
//                         <Link href="/blog">Blogs</Link>
//                       </li>
//                       <li>
//                         <Link href="/blog/layout-2">Blogs Layout 2</Link>
//                       </li>
//                       <li>
//                         <Link href="/blog/details">Blog Details</Link>
//                       </li>
//                     </ul>
//                   </div>
//                 </div>

//                 <Link href="/contact">Contact</Link>
//               </nav>
//             </div>
//           </div>

//           {/* ACTIONS */}
//           <div className="ul-header-actions">
//             <button
//               className="ul-header-search-opener"
//               aria-label="Open search"
//             >
//               <i className="flaticon-search"></i>
//             </button>

//             <Link href="/join" className="ul-btn d-sm-inline-flex d-none">
//               <i className="flaticon-fast-forward-double-right-arrows-symbol"></i>
//               &nbsp;Join With us
//             </Link>

//             <button
//               className="ul-header-sidebar-opener d-lg-none d-inline-flex"
//               aria-label="Open sidebar"
//             >
//               <i className="flaticon-menu"></i>
//             </button>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }
