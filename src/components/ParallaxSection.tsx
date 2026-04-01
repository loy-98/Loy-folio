import { motion } from "motion/react";
import { ReactNode } from "react";

interface ParallaxSectionProps {
  children: ReactNode;
  id?: string;
  isFirst?: boolean;
}

export default function ParallaxSection({ children, id }: ParallaxSectionProps) {
  return (
    <section
      id={id}
      className="relative flex min-h-screen w-full items-center justify-center py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full"
      >
        {children}
      </motion.div>
    </section>
  );
}
