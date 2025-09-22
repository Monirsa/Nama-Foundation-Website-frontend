import "../styles/style.css";
import "../styles/flaticon_charitics.css";
// In your layout.js or _app.js
import "../../node_modules/swiper/swiper-bundle.min.css";
// import "swiper/swiper-bundle.min";
import "bootstrap/dist/css/bootstrap.min.css";
import "flatpickr/dist/flatpickr.min.css";
import "swiper/css";
import "nouislider/dist/nouislider.min.css";
import "../globals.css";
// Your Splide structure (from your screenshot) uses this path:
import "@splidejs/splide/dist/css/splide.min.css"; // ✅ not /css/splide.min.css
import ChariticsApp from "../js/ChariticsApp";
import Header from "../shared/Header";
import { Footer } from "../shared/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <Header />
        {children}
        {/* <ChariticsApp /> */}
        <Footer />
      </body>
    </html>
  );
}
