"use client";

import { useEffect } from "react";
import "animate.css/animate.min.css";

export default function WowInitializer() {
  useEffect(() => {
    // Dynamically import WOW only on client side
    if (typeof window !== "undefined") {
      import("wow.js").then((WOW) => {
        new WOW.default({
          boxClass: "wow",
          animateClass: "animate__animated",
          mobile: true,
          live: false,
          offset: 0,
        }).init();
      });
    }
  }, []);

  return null; // This component doesn't render anything visible
}
