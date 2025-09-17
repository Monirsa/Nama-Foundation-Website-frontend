"use client"; // 👈 must be the first line in the file

import { useEffect } from "react";
import { About } from "./About";
import Banner from "./Banner";
import { Blogs } from "./Blogs";
import { Footer } from "../shared/Footer";
import Stats from "./Stats";
import TestimonialSlider from "./TestimonialSlider";
import { Video } from "./Video";
import * as contentful from "contentful";
import MapChart from "./MapChart";

import * as echarts from "echarts";

export function Collect() {
  return (
    <main className="overflow-hidden">
      <Banner />
      <About />
      <Video />
      <Stats />
      <TestimonialSlider />
      <MapChart />
      <Blogs />
      {/* <Footer /> */}
    </main>
  );
}
