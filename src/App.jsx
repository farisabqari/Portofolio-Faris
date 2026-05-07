import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";

function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* BACKGROUND LAYERS */}
      <div className="mesh-gradient" />
      <div className="noise-texture" />
      <div className="fixed inset-0 z-[-2] bg-grid pointer-events-none opacity-40" />
      <div 
        className="fixed inset-0 z-[-1] spotlight pointer-events-none transition-opacity duration-500" 
        style={{ '--x': `${mousePos.x}px`, '--y': `${mousePos.y}px` }}
      />

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;