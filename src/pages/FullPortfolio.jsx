import { motion } from "framer-motion";
import Home from "../pages/Home";
import About from "../pages/About";
import Experience from "../pages/Experience";
import Projects from "../pages/Projects";
import Contact from "../pages/Contact";

const sectionTransition = {
  duration: 0.52,
  ease: [0.22, 1, 0.36, 1],
};

function SlideSection({ id, children, isFirst = false }) {
  if (isFirst) {
    return (
      <section id={id} className="flow-section flow-section-hero">
        {children}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      className="flow-section"
      initial={{ opacity: 0.5, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.04 }}
      transition={sectionTransition}
    >
      {children}
    </motion.section>
  );
}

export default function FullPortfolio() {
  return (
    <div className="portfolio-flow">
      <SlideSection id="home" isFirst>
        <Home />
      </SlideSection>
      <SlideSection id="about">
        <About />
      </SlideSection>
      <SlideSection id="experience">
        <Experience />
      </SlideSection>
      <SlideSection id="projects">
        <Projects />
      </SlideSection>
      <SlideSection id="contact">
        <Contact />
      </SlideSection>
    </div>
  );
}
