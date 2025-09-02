import Image from "next/image";
import Accordion from "./js/Accordion";

import Header from "./header/Header";
import { Collect } from "./MainPage/page";
import { SiderSection } from "./MainPage/SiderSection";
import Tabs from "./js/Tabs";
import ProgressBar from "./js/ProgressBar";
import CountdownTimer from "./js/CountdownTimer";
import { Footer } from "./MainPage/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <SiderSection />
      {/* <Accordion items={faq} defaultOpen={0}/> */}
      {/* <Tabs/> */}
      {/* <ProgressBar value={64}/> */}
      {/* <CountdownTimer  to="2025-12-31T23:59:59Z"/> */}
      <Collect />
      <Footer />
    </>
  );
}
