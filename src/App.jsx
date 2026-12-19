// App — puts the layered scene behind the page and stacks the sections.
// Section order here must match the place order in src/scene/Scene.jsx.
import { Analytics } from "@vercel/analytics/react";
import Scene from './scene/Scene.jsx';
import Particles from './scene/Particles.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Skills from './sections/Skills.jsx';
import Projects from './sections/Projects.jsx';
import ProblemSolving from './sections/ProblemSolving.jsx';
import Contact from './sections/Contact.jsx';
import { useTheme } from './hooks/useTheme.js';
import { useReducedMotion } from './hooks/useReducedMotion.js';
import { useSmoothScroll } from './hooks/useSmoothScroll.js';
import { useActiveSection } from './hooks/useActiveSection.js';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'dsa', 'contact'];

export default function App() {
  const { theme, preference, cycle } = useTheme();
  const reducedMotion = useReducedMotion();
  useSmoothScroll(reducedMotion);
  const active = useActiveSection(SECTION_IDS);

  return (
    <>
      <Analytics />
      <Scene theme={theme} sectionIds={SECTION_IDS} reducedMotion={reducedMotion} />
      <Particles section={active} theme={theme} disabled={reducedMotion} />
      <Navbar active={active} preference={preference} onCycleTheme={cycle} />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <ProblemSolving />
        <Contact />
      </main>
    </>
  );
}
