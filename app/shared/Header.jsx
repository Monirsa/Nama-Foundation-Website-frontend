"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    { title: "Edu Loan", url: "/education-loans" },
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

    setResults(
      pages.filter((p) =>
        p.title.toLowerCase().includes(query.toLowerCase())
      )
    );
  }, [query]);

  const closeSidebar = () => {
    setMobileMenuOpen(false);
    document.body.classList.remove("menu-open");
  };

  const openSidebar = () => {
    setMobileMenuOpen(true);
    document.body.classList.add("menu-open");
  };

  const goToPage = (url) => {
    router.push(url);
    setQuery("");
    setResults([]);
    setSearchOpen(false);
    closeSidebar();
  };

  useEffect(() => {
    document.body.classList.toggle("menu-open", mobileMenuOpen);

    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const stickyHeader = document.querySelector(".to-be-sticky");

    const closeSidebarOnDesktop = () => {
      if (window.innerWidth >= 992) {
        closeSidebar();
      }
    };

    let ticking = false;

    const onScroll = () => {
      if (!stickyHeader) return;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          stickyHeader.classList.toggle("sticky", window.scrollY > 80);
          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener("resize", closeSidebarOnDesktop);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", closeSidebarOnDesktop);
      window.removeEventListener("scroll", onScroll);
      document.body.classList.remove("menu-open");
    };
  }, []);

  useEffect(() => {
    const handleMobileSubmenu = (e) => {
      if (window.innerWidth >= 992) return;

      const submenuTrigger = e.target.closest(
        ".ul-sidebar .has-sub-menu > a"
      );

      const clickedLink = e.target.closest(".ul-sidebar .ul-header-nav a[href]");

      if (submenuTrigger) {
        e.preventDefault();
        submenuTrigger.parentElement.classList.toggle("active");
        return;
      }

      if (clickedLink && !clickedLink.closest(".has-sub-menu > a")) {
        closeSidebar();
      }
    };

    document.addEventListener("click", handleMobileSubmenu);

    return () => {
      document.removeEventListener("click", handleMobileSubmenu);
    };
  }, []);

  const Menu = () => (
    <nav className="ul-header-nav">
      <div className="has-sub-menu">
        <a href="#">About Us</a>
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

      <div className="has-sub-menu">
        <a href="#">Areas of Focus</a>
        <div className="ul-header-submenu">
          <ul>
            <li><Link href="/education-sector">Education Sector</Link></li>
            <li><Link href="/third-sector">Third Sector</Link></li>
          </ul>
        </div>
      </div>

        <Link href="/past-events">Events</Link>

      <Link href="/news">News</Link>


      <Link href="/our-partner">Our Partners</Link>

      <div className="has-sub-menu">
        <a href="#">Application</a>
        <div className="ul-header-submenu">
          <ul>
            <li><Link href="/scholarship">Scholarship</Link></li>
            <li><Link href="/education-loans">Education Loans</Link></li>
            <li><Link href="/grant">Grant</Link></li>
            <li><Link href="/application">Volunteer and Internship Application</Link></li>
            <li><a href="https://www.multaqa.namafoundation.org/" target="_blank" rel="noopener noreferrer">Multaqa</a></li>
            <li><a href="https://namaevents.namafoundation.org/" target="_blank" rel="noopener noreferrer">NAMA Events App</a></li>
          </ul>
        </div>
      </div>

      <div className="has-sub-menu">
        <a href="#">Resources</a>
        <div className="ul-header-submenu">
          <ul>
            <li>
              <Link href="https://namafoundation.org/journal/index.php/nijed/index">
                NAMA International Journal of Education and Development (NIJED)
              </Link>
            </li>
            <li><Link href="/nama-index">NAMA Index</Link></li>
            <li><Link href="/Resources">Digital Library</Link></li>
            <li><a href="https://academy.namafoundation.org/" target="_blank" rel="noopener noreferrer">NAMA Academy</a></li>
          </ul>
        </div>
      </div>

      <Link href="/contact">Contact</Link>
    </nav>
  );

  return (
    <>
      <header className="ul-header">
        <div className="ul-header-bottom to-be-sticky">
          <div className="ul-header-bottom-wrapper ul-header-container">
            <div className="logo-container">
              <Link href="/" className="d-inline-block" onClick={closeSidebar}>
                <img src="/img/logo-2.png" alt="logo" className="logo" />
              </Link>
            </div>

            {/* DESKTOP MENU - unchanged */}
            <div className="ul-header-nav-wrapper">
              <div className="to-go-to-sidebar-in-mobile">
                <Menu />
              </div>
            </div>

            <div className="ul-header-actions">
              <div className="header-search" ref={searchRef}>
                <button
                  type="button"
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
                    onChange={(e) => setQuery(e.target.value)}
                  />

                  {results.length > 0 && (
                    <div className="search-results">
                      {results.map((item, i) => (
                        <div
                          key={i}
                          className="search-result-item"
                          onClick={() => goToPage(item.url)}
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

              <button
                type="button"
                className="ul-header-sidebar-opener d-lg-none d-inline-flex"
                onClick={openSidebar}
              >
                <i className="flaticon-menu"></i>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE MENU ONLY */}
      <div className={`ul-sidebar ${mobileMenuOpen ? "active" : ""}`}>
        <button type="button" className="ul-sidebar-closer" onClick={closeSidebar}>
          <i className="flaticon-close"></i>
        </button>

        <div className="ul-sidebar-header-nav-wrapper">
          <Menu />
        </div>
      </div>
    </>
  );
}