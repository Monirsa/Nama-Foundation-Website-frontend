import Header from "../header/Header";
// import Stats from "../sections/Stats";
import { About } from "./About";
import { AboutPage } from "./AboutPage";
import Gallary from "./Gallary";
import Strategies from "./Strategies";
import { VisionAndMission } from "./VisionAndMission";

export default function Collect() {
  return (
    <main>
      <AboutPage />
      <About />
      <VisionAndMission />
      <Strategies />
      <Gallary />
    </main>
  );
}
