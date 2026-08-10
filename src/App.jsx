import { useState, lazy, Suspense } from "react";

import { Navbar } from "./components/Navbar";
import Home from "./sections/Home";

// Dynamic Code-Splitting for Below-the-Fold Sections (Ultra-Fast Initial Load)
const About = lazy(() => import("./sections/About"));
const TechStack = lazy(() => import("./sections/TechStack"));
const Projects = lazy(() => import("./sections/Projects"));
const Certifications = lazy(() => import("./sections/Certifications"));
const Contact = lazy(() => import("./sections/Contact"));
const Resume = lazy(() => import("./components/Resume"));
const Footer = lazy(() => import("./components/Footer"));

function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const openResume = () => setIsResumeOpen(true);
  const closeResume = () => setIsResumeOpen(false);

  return (
    <main className="w-full overflow-x-hidden bg-black text-white min-h-screen">
      <Navbar onOpenResume={openResume} />
      <Home onOpenResume={openResume} />

      {/* Lazy-Loaded Below-the-Fold Portfolio Sections */}
      <Suspense fallback={<div className="w-full h-32 flex items-center justify-center text-slate-500 text-sm">Loading...</div>}>
        <About />
        <TechStack />
        <Projects />
        <Certifications />
        <Contact />
        <Resume
          isOpen={isResumeOpen}
          onOpen={openResume}
          onClose={closeResume}
        />
        <Footer />
      </Suspense>
    </main>
  );
}

export default App;
