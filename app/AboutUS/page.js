import Header from "../shared/Header";
// import Stats from "../sections/Stats";
import { About } from "./About";
import { AboutPage } from "./AboutPage";
import AreaOfIntervention from "./AreaOfIntervention";
import Gallary from "./Gallary";
import WorldMapStyled from "./MapChart";
import StrategicGoals from "./StrategicGoals";
import Strategies from "./Stratgies";
import Values from "./Values";
import { VisionAndMission } from "./VisionAndMission";
WorldMapStyled;
export default function Collect() {
  return (
    <main>
      <AboutPage />
      <About />
      <VisionAndMission />
      <Strategies />
      <Values />
      <StrategicGoals />
      <AreaOfIntervention />
      <WorldMapStyled />
      <Gallary />
    </main>
  );
}
