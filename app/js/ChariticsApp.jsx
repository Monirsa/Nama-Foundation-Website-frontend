"use client";

import { useEffect, useState } from "react";

export default function ChariticsApp() {
  const [isMobile, setIsMobile] = useState(false);
  const [sidebarActive, setSidebarActive] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    // Initialize everything after component mounts
    const initializeApp = async () => {
      try {
        // Hide preloader
        const preloader = document.getElementById("preloader");
        if (preloader) {
          preloader.style.display = "none";
          document.body.style.position = "static";
        }

        // Initialize mobile detection
        checkMobile();
        window.addEventListener("resize", checkMobile);

        // Initialize mobile navigation
        initializeMobileNavigation();

        // Initialize sticky header
        initializeStickyHeader();

        // Load and initialize external libraries
        await initializeExternalLibraries();

        // Set copyright year
        setCopyrightYear();
      } catch (error) {
        console.error("Error initializing app:", error);
      }
    };

    initializeApp();

    // Cleanup function
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const checkMobile = () => {
    setIsMobile(window.innerWidth < 992);
  };

  const initializeMobileNavigation = () => {
    // Mobile menu toggle
    const updateMenuPosition = () => {
      const ulMobileMenuContent = document.querySelector(
        ".to-go-to-sidebar-in-mobile"
      );
      const ulHeaderNavMobileWrapper = document.querySelector(
        ".ul-sidebar-header-nav-wrapper"
      );
      const ulHeaderNavOgWrapper = document.querySelector(
        ".ul-header-nav-wrapper"
      );

      if (
        !ulMobileMenuContent ||
        !ulHeaderNavMobileWrapper ||
        !ulHeaderNavOgWrapper
      )
        return;

      if (window.innerWidth < 992) {
        ulHeaderNavMobileWrapper.appendChild(ulMobileMenuContent);
      } else {
        ulHeaderNavOgWrapper.appendChild(ulMobileMenuContent);
      }
    };

    updateMenuPosition();
    window.addEventListener("resize", updateMenuPosition);

    // Mobile submenu handling
    const ulHeaderNavMobileItems = document.querySelectorAll(".has-sub-menu");
    ulHeaderNavMobileItems.forEach((item) => {
      item.addEventListener("click", () => {
        if (window.innerWidth < 992) {
          item.classList.toggle("active");
        }
      });
    });
  };

  const initializeStickyHeader = () => {
    const ulHeader = document.querySelector(".to-be-sticky");
    if (!ulHeader) return;

    const handleScroll = () => {
      if (window.scrollY > 80) {
        ulHeader.classList.add("sticky");
        setIsSticky(true);
        updateLogo(true); // Change to sticky logo
      } else {
        ulHeader.classList.remove("sticky");
        setIsSticky(false);
        updateLogo(false); // Change back to normal logo
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Initialize logo on first load
    updateLogo(false);
  };

  // Function to update the logo based on sticky state
  const updateLogo = (isSticky) => {
    // Get all logo elements in the header and sidebar
    const headerLogos = document.querySelectorAll(
      ".ul-header .logo, .ul-header-bottom .logo"
    );
    const sidebarLogo = document.querySelector(".ul-sidebar-header-logo .logo");

    // Define your logo paths
    const normalLogo = "/img/logo.png"; // Normal logo
    const stickyLogo = "/img/sticky-logo.png"; // Logo for sticky state

    // Update header logos
    headerLogos.forEach((logo) => {
      if (isSticky) {
        logo.src = stickyLogo;
        logo.classList.add("sticky-logo");
        logo.classList.remove("normal-logo");
      } else {
        logo.src = normalLogo;
        logo.classList.add("normal-logo");
        logo.classList.remove("sticky-logo");
      }
    });

    // Keep sidebar logo consistent (optional)
    if (sidebarLogo && !sidebarLogo.src.includes(normalLogo)) {
      sidebarLogo.src = normalLogo;
    }
  };

  const initializeExternalLibraries = async () => {
    // Dynamically import external libraries
    const [
      { default: Swiper },
      { default: SlimSelect },
      { default: mixitup },
      { default: WOW },
      { default: flatpickr },
      { default: noUiSlider },
    ] = await Promise.all([
      import("swiper/bundle"),
      import("slim-select"),
      import("mixitup"),
      import("../../public/animate-wow/wow.min.js"),
      import("flatpickr"),
      import("nouislider"),
    ]);

    // Initialize Swiper sliders
    initializeSwipers(Swiper);

    // Initialize SlimSelect
    initializeSlimSelects(SlimSelect);

    // Initialize MixItUp
    if (document.querySelector(".ul-filter-products-wrapper")) {
      mixitup(".ul-filter-products-wrapper");
    }

    // Initialize WOW.js
    new WOW({}).init();

    // Initialize Flatpickr
    initializeFlatpickr(flatpickr);

    // Initialize noUiSlider
    initializeNoUiSlider(noUiSlider);

    // Initialize parallax effect
    initializeParallax();
  };

  const initializeSwipers = (Swiper) => {
    // Product sliders
    const swiperConfigs = [
      {
        selector: ".ul-products-slider-1",
        options: {
          slidesPerView: 3,
          loop: true,
          autoplay: true,
          spaceBetween: 15,
          navigation: {
            nextEl: ".ul-products-slider-1-nav .next",
            prevEl: ".ul-products-slider-1-nav .prev",
          },
          breakpoints: {
            0: { slidesPerView: 1 },
            480: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
            1200: { spaceBetween: 20 },
            1400: { spaceBetween: 22 },
            1600: { spaceBetween: 26 },
            1700: { spaceBetween: 30 },
          },
        },
      },
      {
        selector: ".ul-products-slider-2",
        options: {
          slidesPerView: 3,
          loop: true,
          autoplay: true,
          spaceBetween: 15,
          navigation: {
            nextEl: ".ul-products-slider-2-nav .next",
            prevEl: ".ul-products-slider-2-nav .prev",
          },
          breakpoints: {
            0: { slidesPerView: 1 },
            480: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
            1200: { spaceBetween: 20 },
            1400: { spaceBetween: 22 },
            1600: { spaceBetween: 26 },
            1700: { spaceBetween: 30 },
          },
        },
      },
      // Add more Swiper configurations as needed
    ];

    swiperConfigs.forEach((config) => {
      if (document.querySelector(config.selector)) {
        new Swiper(config.selector, config.options);
      }
    });
  };

  const initializeSlimSelects = (SlimSelect) => {
    // Header search category
    if (document.querySelector("#ul-header-search-category")) {
      new SlimSelect({
        select: "#ul-header-search-category",
        settings: { showSearch: false },
      });
    }

    // Checkout country
    if (document.querySelector("#ul-checkout-country")) {
      new SlimSelect({
        select: "#ul-checkout-country",
        settings: {
          showSearch: false,
          contentLocation: document.querySelector(
            ".ul-checkout-country-wrapper"
          ),
        },
      });
    }

    // Add more SlimSelect initializations as needed
  };

  const initializeFlatpickr = (flatpickr) => {
    if (
      document.querySelector(".date-input") ||
      document.querySelector(".time-input")
    ) {
      flatpickr(".date-input", {});
      flatpickr(".time-input", {
        enableTime: true,
        noCalendar: true,
        dateFormat: "H:i",
      });
    }
  };

  const initializeNoUiSlider = (noUiSlider) => {
    const priceFilterSlider = document.getElementById(
      "ul-products-price-filter-slider"
    );
    if (priceFilterSlider) {
      noUiSlider.create(priceFilterSlider, {
        start: [20, 80],
        connect: true,
        range: { min: 0, max: 100 },
      });
    }
  };

  const initializeParallax = () => {
    const parallaxImage = document.querySelector(".ul-video-cover");
    if (!parallaxImage) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          window.addEventListener("scroll", parallaxEffect);
          parallaxEffect();
        } else {
          window.removeEventListener("scroll", parallaxEffect);
        }
      });
    });

    observer.observe(parallaxImage);

    function parallaxEffect() {
      const rect = parallaxImage.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const imageCenter = rect.top + rect.height / 2;
      const viewportCenter = windowHeight / 2;
      const offset = (imageCenter - viewportCenter) * -0.5;

      parallaxImage.style.transform = `translateY(${offset}px)`;
    }
  };

  const setCopyrightYear = () => {
    const yearElement = document.getElementById("footer-copyright-year");
    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }
  };

  const toggleSidebar = () => {
    setSidebarActive(!sidebarActive);
    const ulSidebar = document.querySelector(".ul-sidebar");
    if (ulSidebar) {
      ulSidebar.classList.toggle("active", !sidebarActive);
    }
  };

  const toggleSearch = () => {
    setSearchActive(!searchActive);
    const searchForm = document.querySelector(".ul-search-form-wrapper");
    if (searchForm) {
      searchForm.classList.toggle("active", !searchActive);
    }
  };

  return (
    <>
      {/* Event handlers for mobile menu and search */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            // Sidebar opener
            document.querySelector('.ul-header-sidebar-opener')?.addEventListener('click', () => {
              document.querySelector('.ul-sidebar')?.classList.add('active');
            });
            
            // Sidebar closer
            document.querySelector('.ul-sidebar-closer')?.addEventListener('click', () => {
              document.querySelector('.ul-sidebar')?.classList.remove('active');
            });
            
            // Search opener
            document.querySelector('.ul-header-search-opener')?.addEventListener('click', () => {
              document.querySelector('.ul-search-form-wrapper')?.classList.add('active');
            });
            
            // Search closer
            document.querySelector('.ul-search-closer')?.addEventListener('click', () => {
              document.querySelector('.ul-search-form-wrapper')?.classList.remove('active');
            });
          `,
        }}
      />
    </>
  );
}
