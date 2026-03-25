"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Header() {

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const router = useRouter();
  const searchRef = useRef(null);

  const pages = [
    { title: "About Us", url: "/AboutUS" },
    { title: "Board of Trustees", url: "/Team/Trustees" },
    { title: "Our Team", url: "/Team" },
    { title: "CEO Message", url: "/CEO" },
    { title: "Education Sector", url: "/education-sector" },
    { title: "Third Sector", url: "/third-sector" },
    { title: "Upcoming Events", url: "/upcoming-events" },
    { title: "Past Events", url: "/past-events" },
    { title: "Scholarship", url: "/scholarship" },
    { title: "Edu Loan", url: "/edu-loan" },
    { title: "Grant", url: "/grant" },
    { title: "Volunteer Application", url: "/application" },
    { title: "Resources", url: "/Resources" },
    { title: "Contact", url: "/contact" },
  ];

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const filtered = pages.filter((p) =>
      p.title.toLowerCase().includes(query.toLowerCase())
    );

    setResults(filtered);
  }, [query]);

  const goToPage = (url) => {
    router.push(url);
    setQuery("");
    setResults([]);
    setSearchOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const navRoot = document.querySelector(".ul-header-nav");
    const sidebar = document.querySelector(".ul-sidebar");
    const sidebarOpener = document.querySelector(".ul-header-sidebar-opener");
    const sidebarCloser = document.querySelector(".ul-sidebar-closer");

    const mobileMenuContent = document.querySelector(".to-go-to-sidebar-in-mobile");
    const mobileWrapper = document.querySelector(".ul-sidebar-header-nav-wrapper");
    const desktopWrapper = document.querySelector(".ul-header-nav-wrapper");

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

    moveMenu();

    const onResize = () => moveMenu();
    window.addEventListener("resize", onResize);

    const openSidebar = () => sidebar?.classList.add("active");
    const closeSidebar = () => sidebar?.classList.remove("active");

    sidebarOpener?.addEventListener("click", openSidebar);
    sidebarCloser?.addEventListener("click", closeSidebar);

    const onNavClick = (e) => {
      if (window.innerWidth >= 992) return;

      const btn = e.target.closest(".has-sub-menu > button");
      if (!btn) return;

      btn.parentElement.classList.toggle("active");
    };

    navRoot?.addEventListener("click", onNavClick);

    let ticking = false;

    const onScroll = () => {
      if (!stickyHeader) return;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 80) {
            stickyHeader.classList.add("sticky");
          } else {
            stickyHeader.classList.remove("sticky");
          }
          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      navRoot?.removeEventListener("click", onNavClick);
      sidebarOpener?.removeEventListener("click", openSidebar);
      sidebarCloser?.removeEventListener("click", closeSidebar);
    };
  }, []);

  return (
<header className="ul-header">

<div className="ul-header-bottom to-be-sticky">
<div className="ul-header-bottom-wrapper ul-header-container">

{/* LOGO */}
<div className="logo-container">
<Link href="/" className="d-inline-block">
<img src="/img/logo.png" alt="logo" className="logo" />
</Link>
</div>

{/* NAVIGATION */}
<div className="ul-header-nav-wrapper">
<div className="to-go-to-sidebar-in-mobile">

<nav className="ul-header-nav">

{/* About */}
<div className="has-sub-menu">
<a type="button">About Us</a>
<div className="ul-header-submenu">
<ul>
<li><Link href="/">Home</Link></li>
<li><Link href="/AboutUS">Overview</Link></li>
<li><Link href="/Team/Trustees">Board of Trustees</Link></li>
<li><Link href="/Team">Our Team</Link></li>
<li><Link href="/CEO">CEO Message</Link></li>
</ul>
</div>
</div>

{/* Focus */}
<div className="has-sub-menu">
<a type="button">Areas of Focus</a>
<div className="ul-header-submenu">
<ul>
<li><Link href="/education-sector">Education Sector</Link></li>
<li><Link href="/third-sector">Third Sector</Link></li>
</ul>
</div>
</div>

{/* Events */}
<div className="has-sub-menu">
<a type="button">Events</a>
<div className="ul-header-submenu">
<ul>
<li><Link href="/upcoming-events">Upcoming Events</Link></li>
<li><Link href="/past-events">Past Events</Link></li>
</ul>
</div>
</div>

<Link href="/our-partner">Our Partners</Link>

{/* Application */}
<div className="has-sub-menu">
<a type="button">Application</a>
<div className="ul-header-submenu">
<ul>
<li><Link href="/scholarship">Scholarship</Link></li>
<li><Link href="/edu-loan">Education Funds</Link></li>
<li><Link href="/grant">Grant</Link></li>
<li><Link href="/nama-index">NAMA Index</Link></li>
<li><Link href="/application">Volunteer and Internship Application</Link></li>
</ul>
</div>
</div>

{/* Resources */}
<div className="has-sub-menu">
<a type="button">Resources</a>
<div className="ul-header-submenu">
<ul>
<li><Link href="https://namafoundation.org/journal/index.php/nijed/index">NIJED</Link></li>
<li><Link href="/Resources">Publications</Link></li>
</ul>
</div>
</div>

<Link href="/contact">Contact</Link>

</nav>
</div>
</div>

{/* ACTIONS */}
<div className="ul-header-actions">

<div className="header-search" ref={searchRef}>

<button
className="ul-header-search-opener"
onClick={() => setSearchOpen(!searchOpen)}
>
<i className="flaticon-search"></i>
</button>

<div className={`header-search-bar ${searchOpen ? "open" : ""}`}>

<input
type="text"
placeholder="Search pages..."
value={query}
onChange={(e)=>setQuery(e.target.value)}
/>

{results.length>0 &&(
<div className="search-results">
{results.map((item,i)=>(
<div
key={i}
className="search-result-item"
onClick={()=>goToPage(item.url)}
>
{item.title}
</div>
))}
</div>
)}

</div>

</div>

<Link href="/become-partner" className="ul-btn d-sm-inline-flex d-none">
Become a Partner
</Link>

<button className="ul-header-sidebar-opener d-lg-none d-inline-flex">
<i className="flaticon-menu"></i>
</button>

</div>

</div>
</div>

</header>
);
}