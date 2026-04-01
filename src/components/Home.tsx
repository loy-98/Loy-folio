import { motion, useScroll, useTransform, useSpring } from "motion/react";
import Hero from "./Hero";
import About from "./About";
import Experience from "./Experience";
import Work from "./Work";
import Contact from "./Contact";
import Footer from "./Footer";
import ParallaxSection from "./ParallaxSection";
import Scene from "./Scene";

export default function Home() {
  const { scrollYProgress } = useScroll();
  
  // Smooth out the scroll progress for the video scrubbing
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.001
  });
  
  // Fade out the background video after the Experience section (approx 60% of the total scroll)
  const backgroundOpacity = useTransform(
    smoothProgress,
    [0, 0.55, 0.65], 
    [1, 1, 0]
  );
  
  return (
    <>
      <motion.div 
        style={{ opacity: backgroundOpacity }}
        className="fixed inset-0 z-0"
      >
        <Scene progress={smoothProgress} />
      </motion.div>
      <main className="relative z-10">
        <ParallaxSection id="home">
          <Hero />
        </ParallaxSection>
        
        <ParallaxSection id="about">
          <About />
        </ParallaxSection>

        <ParallaxSection id="experience">
          <Experience />
        </ParallaxSection>
        
        <ParallaxSection id="work">
          <Work />
        </ParallaxSection>
        
        <ParallaxSection id="contact">
          <Contact />
        </ParallaxSection>
      </main>
      <Footer />
    </>
  );
}
