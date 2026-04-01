import { motion } from "motion/react";

export default function Hero() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="relative z-10 max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-4 text-5xl font-bold tracking-tighter sm:text-7xl md:text-8xl"
        >
          HOMOLOY TURUNG
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mx-auto max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base md:text-lg"
        >
          User-centered UI/UX designer crafting accessible, research-driven digital experiences across web and mobile, with expertise in interaction design, prototyping, and design systems.
        </motion.p>
      </div>

    </div>
  );
}
