import "./styles/style.css";
import "./styles/flaticon_charitics.css";
// In your layout.js or _app.js
import "../node_modules/swiper/swiper-bundle.min.css";
import "../node_modules/swiper/swiper-bundle.min.js";
import "bootstrap/dist/css/bootstrap.min.css";
import "flatpickr/dist/flatpickr.min.css";
import "swiper/css";
import "nouislider/dist/nouislider.min.css";
import "./globals.css";
// Your Splide structure (from your screenshot) uses this path:
import "@splidejs/splide/dist/css/splide.min.css"; // ✅ not /css/splide.min.css
import ChariticsApp from "./js/ChariticsApp";
import Header from "./shared/Header";
import { Footer } from "./shared/Footer";
// import { config } from "@fortawesome/fontawesome-svg-core";
// import "@fortawesome/fontawesome-svg-core/styles.css";
// import "../";
import "../lib/fontawesome";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { AuthProvider } from "@/contexts/AuthContext";
import WowInitializer from "./components/WowInitializer";

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <AuthProvider>
          {/* <WowInitializer /> */}
          {/* <Header /> */}
          {children}
          <Toaster />
          <Sonner />
          {/* <ChariticsApp /> */}
          {/* <Footer /> */}
        </AuthProvider>
      </body>
    </html>
  );
}
