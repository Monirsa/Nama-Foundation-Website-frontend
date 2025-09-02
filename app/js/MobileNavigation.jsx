// components/MobileNavigation.js
'use client';

import { useEffect } from 'react';

export default function MobileNavigation() {
  useEffect(() => {
    const updateMenuPosition = () => {
      const ulMobileMenuContent = document.querySelector(".to-go-to-sidebar-in-mobile");
      const ulHeaderNavMobileWrapper = document.querySelector(".ul-sidebar-header-nav-wrapper");
      const ulHeaderNavOgWrapper = document.querySelector(".ul-header-nav-wrapper");

      if (!ulMobileMenuContent || !ulHeaderNavMobileWrapper || !ulHeaderNavOgWrapper) return;

      if (window.innerWidth < 992) {
        ulHeaderNavMobileWrapper.appendChild(ulMobileMenuContent);
      } else {
        ulHeaderNavOgWrapper.appendChild(ulMobileMenuContent);
      }
    };

    updateMenuPosition();
    window.addEventListener("resize", updateMenuPosition);

    return () => {
      window.removeEventListener("resize", updateMenuPosition);
    };
  }, []);

  return null;
}