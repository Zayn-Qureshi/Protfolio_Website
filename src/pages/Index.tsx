import { MotionConfig } from "framer-motion";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-alabaster text-espresso">
        <Navigation />
        <main>
          <Hero />
          <Projects />
          <Experience />
        </main>
        <Contact />
      </div>
    </MotionConfig>
  );
};

export default Index;
