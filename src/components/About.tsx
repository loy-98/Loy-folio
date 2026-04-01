import { motion } from "motion/react";

export default function About() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col justify-center px-6 pt-40 pb-20">
      <div className="grid items-center gap-16 md:grid-cols-2">
        <motion.div
          initial={{ x: -50 }}
          whileInView={{ x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="mb-8 text-4xl font-bold tracking-tight md:text-5xl">ABOUT ME</h2>
          <div className="space-y-6 text-lg leading-relaxed text-white/60">
            <p>
              I'm a passionate UI/UX designer dedicated to creating meaningful digital experiences that put users first. With years of experience across various industries, I've honed my skills in transforming complex problems into elegant, intuitive solutions.
            </p>
            <p>
              My design philosophy centers on empathy, collaboration, and continuous iteration. I believe great design happens when we truly understand our users and work closely with cross-functional teams to bring ideas to life.
            </p>
          </div>

          <div className="mt-12">
            <h3 className="mb-6 text-xs font-bold tracking-[0.2em] uppercase text-white/40">Tools</h3>
            <div className="flex flex-wrap gap-3">
              {["Figma", "Framer", "Adobe XD", "Photoshop", "Illustrator", "Sketch", "Miro", "InVision", "Survey Monkey"].map((tool) => (
                <span 
                  key={tool}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/70 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ scale: 0.9 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[4/5] overflow-hidden rounded-3xl"
        >
          <img
            src="https://delighted-jade-wdayqoiauk.edgeone.app/ladakh2.jpeg"
            alt="Homoloy Turung"
            className="h-full w-full object-cover transition-all duration-700 hover:grayscale-0"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </motion.div>
      </div>
    </div>
  );
}
