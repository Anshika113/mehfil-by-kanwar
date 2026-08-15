import { Route, Routes } from "react-router-dom";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import { Schema, ScrollToTop, StickyBar, WhatsAppFloat } from "./components/site.jsx";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import PrivateDining from "./pages/PrivateDining.jsx";
import Reserve from "./pages/Reserve.jsx";
import { NotFound, Privacy } from "./pages/Static.jsx";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollToTop />
      <Schema />
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/private-dining" element={<PrivateDining />} />
          <Route path="/reserve" element={<Reserve />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
      <StickyBar />
    </>
  );
}
