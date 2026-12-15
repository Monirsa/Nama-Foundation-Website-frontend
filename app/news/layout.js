import Header from "../shared/Header";
import { Footer } from "../shared/Footer";

// Same frame as the other content pages (e.g. past-events/layout.js).
export default function NewsLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
