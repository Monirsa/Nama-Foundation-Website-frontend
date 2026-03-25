import "../styles/style.css";
import "../styles/flaticon_charitics.css";

import "../../node_modules/swiper/swiper-bundle.min.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "flatpickr/dist/flatpickr.min.css";
import "swiper/css";
import "nouislider/dist/nouislider.min.css";

import "../globals.css";
import "@splidejs/splide/dist/css/splide.min.css";

import ChariticsApp from "../js/ChariticsApp";
import Header from "../shared/Header";
import { Footer } from "../shared/Footer";

export default function RootLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      {/* <ChariticsApp /> */}
      <Footer />
    </>
  );
}