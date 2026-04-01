import { motion } from "motion/react";
import { Mail, Github, Linkedin, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col justify-center px-6 pt-40 pb-20">
      <div className="grid gap-16 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="mb-8 text-4xl font-bold tracking-tight md:text-5xl">GET IN TOUCH</h2>
          <p className="mb-12 max-w-md text-lg text-white/60">
            I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out!
          </p>

          <div className="space-y-6">
            <a href="mailto:turunghomoloy98@gmail.com" className="flex items-center gap-4 text-white/80 transition-colors hover:text-white">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10">
                <Mail size={18} />
              </div>
              <span>turunghomoloy98@gmail.com</span>
            </a>
            
            <div className="flex gap-4">
              <a href="#" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 transition-all hover:bg-white hover:text-black">
                <Linkedin size={20} />
              </a>
              <a href="#" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 transition-all hover:bg-white hover:text-black">
                <Github size={20} />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder:text-white/20 focus:border-white/30 focus:outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder:text-white/20 focus:border-white/30 focus:outline-none"
          />
          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder:text-white/20 focus:border-white/30 focus:outline-none"
          />
          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-black transition-transform hover:scale-[1.02] active:scale-[0.98]">
            <Send size={18} />
            Send Message
          </button>
        </motion.form>
      </div>
    </div>
  );
}
