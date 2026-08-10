import { useState, lazy, Suspense } from "react";

import { Navbar } from "./components/Navbar";
import Home from "./sections/Home";

// Dynamic Code-Splitting for Below-the-Fold Sections (Ultra-Fast Initial Load)
const About = lazy(() => import("./sections/About"));
const TechStack = lazy(() => import("./sections/TechStack").then((m) => ({ default: m.TechStack })));
const Projects = lazy(() => import("./sections/Projects"));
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
        <h2 className="text-3xl font-bold mb-8 md:-mb-3 mt-8 lg:mt-20 px-6 sm:px-10">About Me</h2>
        <About />
        <TechStack />
        <Projects />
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
