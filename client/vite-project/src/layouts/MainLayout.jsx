
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import { useLocation } from "react-router-dom";


function MainLayout({ children }) {
  const { pathname } = useLocation();

  return (
    <>
      <Navbar />
      <main className={pathname === "/" ? "" : "pt-28"}>{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export default MainLayout;
