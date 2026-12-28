import React, { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CursorProvider } from "./context/CursorContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import SubPage from "./pages/SubPage";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <CursorProvider>
        <div className="bg-brand-background min-h-screen text-black">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/projects" element={<SubPage pageKey="projects" />} />
            <Route path="/innovations" element={<SubPage pageKey="innovations" />} />
            <Route path="/gallery" element={<SubPage pageKey="gallery" />} />
            <Route path="/press" element={<SubPage pageKey="press" />} />
            <Route path="/about" element={<SubPage pageKey="about" />} />
            <Route path="/contact" element={<SubPage pageKey="contact" />} />
            <Route path="*" element={<Home />} />
          </Routes>
          <Footer />
        </div>
      </CursorProvider>
    </BrowserRouter>
  );
}
