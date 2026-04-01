import { motion } from "motion/react";

const experiences = [
  {
    role: "Junior Visualiser",
    company: "Bleu",
    period: "Jul 2022 – Jun 2023"
  },
  {
    role: "UI/UX Design Intern",
    company: "Codtech IT Solutions",
    period: "Jun 2025 – Aug 2025"
  },
  {
    role: "Graphic Design Intern",
    company: "Meintur",
    period: "Mar 2021 – Sep 2021"
  }
];

export default function Experience() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col justify-center px-6 pt-40 pb-20">
      <motion.h2 
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="mb-16 text-4xl font-bold tracking-tight md:text-5xl"
      >
        EXPERIENCE
      </motion.h2>

      <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            className="group relative rounded-3xl border border-white/5 bg-white/5 p-8 transition-colors hover:bg-white/10"
          >
            <div className="mb-0">
              <span className="mb-2 block text-xs font-bold tracking-[0.2em] text-white/40 uppercase">
                {exp.period}
              </span>
              <h3 className="text-2xl font-bold text-white group-hover:text-white/90">
                {exp.role}
              </h3>
              <p className="text-lg font-medium text-white/60">
                {exp.company}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
