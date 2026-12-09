import Script from "next/script";

import "./styles/style.css";
import "./styles/flaticon_charitics.css";
import "../node_modules/swiper/swiper-bundle.min.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "flatpickr/dist/flatpickr.min.css";
import "swiper/css";
import "nouislider/dist/nouislider.min.css";
import "./globals.css";
import "@splidejs/splide/dist/css/splide.min.css";

import "../lib/fontawesome";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { AuthProvider } from "@/contexts/AuthContext";
import WowInitializer from "./components/WowInitializer";
import ChariticsApp from "./js/ChariticsApp";
import NamaChatbot from "./components/NamaChatbot";

export const metadata = {
  title: "NAMA Foundation",
  description: "NAMA Foundation Official Website",
  icons: {
    icon: "/img/logo-2.png",
    shortcut: "/img/logo-2.png",
    apple: "/img/logo-2.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <div id="fb-root"></div>

        <AuthProvider>
  <WowInitializer />
  {children}
  <ChariticsApp />
  <NamaChatbot />
  <Toaster />
  <Sonner />
</AuthProvider>

        <Script
          id="facebook-sdk"
          strategy="afterInteractive"
          async
          defer
          crossOrigin="anonymous"
          src="https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v19.0"
        />
      </body>
    </html>
  );
}