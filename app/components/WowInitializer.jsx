"use client";

import { useEffect } from "react";
import WOW from "wow.js";
import "animate.css/animate.min.css";

export default function WowInitializer() {
  useEffect(() => {
    new WOW({
      boxClass: "wow",
      animateClass: "animate__animated",
      mobile: true,
      live: false,
      offset: 0,
    }).init();
  }, []);

  return null; // This component doesn't render anything visible
}
