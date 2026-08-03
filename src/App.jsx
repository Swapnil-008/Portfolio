import { lazy, Suspense } from "react";
import { useTheme } from "./hooks/useTheme.js";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";

// Below-the-fold sections are lazy-loaded so the hero paints as fast as possible.
const Skills = lazy(() => import("./sections/Skills.jsx"));
const Projects = lazy(() => import("./sections/Projects.jsx"));
const Experience = lazy(() => import("./sections/Experience.jsx"));
const Contact = lazy(() => import("./sections/Contact.jsx"));

function SectionFallback() {
  return <div className="py-28" aria-hidden="true" />;
}

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Suspense fallback={<SectionFallback />}>
          <Skills />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Projects />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Experience />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
