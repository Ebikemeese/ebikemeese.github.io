import { BrowserRouter as Router } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Loader from "./components/Loader";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import About from "./components/About";
import Experience from "./components/Experience";
import EducationAndResearch from "./components/EducationAndResearch";
import Awards from "./components/Awards";
import Tech from "./components/Tech";
import Works from "./components/Works";
import Contact from "./components/Contact";
import CustomCursor from "./components/CustomCursor";
import GithubStats from "./components/GithubStats";
import MathBackgroundCanvas from "./components/MathBackgroundCanvas";
import { ThemeProvider } from "./context/ThemeContext";
import { ReactLenis } from "lenis/react";
import type { LenisRef } from "lenis/react";

function App() {
  const pageRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<LenisRef | null>(null);

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);
    return () => gsap.ticker.remove(update);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (pageRef.current) {
        gsap.fromTo(
          pageRef.current,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: "power3.out" },
        );
      }
    }, 4000); // synchronized with Loader exit

    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      <Router basename="/">
        <MathBackgroundCanvas />
        <CustomCursor />
        <Loader />
        <div
          ref={pageRef}
          style={{ opacity: 0 }}
          className="relative z-10 min-h-screen text-slate-900 dark:text-slate-100"
        >
          <ReactLenis
            root
            options={{
              autoRaf: false,
              duration: 1.4,
            }}
            ref={lenisRef}
          />
          <header className="sticky top-0 left-0 w-full z-50">
            <Navbar />
          </header>
          <main>
            <Hero />
            <About />
            <Experience />
            <EducationAndResearch />
            <Awards />
            <Tech />
            <Works />
            <GithubStats />
            <Contact />
          </main>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
