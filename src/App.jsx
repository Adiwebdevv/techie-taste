import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import WhyUs from "./components/WhyUs";
import Reviews from "./components/Reviews";
import Gallery from "./components/Gallery";
import Location from "./components/Location";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

/**
 * Root application component.
 * Renders all sections in order with smooth scroll enabled via CSS.
 */
function App() {
  return (
    <div className="relative min-h-screen bg-charcoal-950 overflow-x-hidden">
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(240,125,0,0.08) 0%, transparent 60%)",
        }}
      />

      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Menu />
        <WhyUs />
        <Reviews />
        <Gallery />
        <Location />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
