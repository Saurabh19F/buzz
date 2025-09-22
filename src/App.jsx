import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Gifts from "./pages/Gifts";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Bill from "./pages/Bill";
import CartButton from "./components/CartButton";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/gifts" element={<Gifts />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/bill" element={<Bill />} />
        </Routes>
      </div>
      <CartButton />
      <Footer />
    </BrowserRouter>
  );
}


