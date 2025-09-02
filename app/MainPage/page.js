"use client";  // 👈 must be the first line in the file

import { useEffect } from "react";
import { About } from "./About";
import Banner from "./Banner";
import { Blogs } from "./Blogs";
import { Footer } from "./Footer";
import Stats from "./Stats";
import TestimonialSlider from "./TestimonialSlider";
import { Video } from "./Video";
import * as contentful from "contentful";



export  function Collect() {
  

  return (
    <main className="overflow-hidden">
      <Banner />
      <About />
      <Video />
      <Stats />
      <TestimonialSlider />
      <Blogs />
      {/* <Footer /> */}
    </main>
  );
}
