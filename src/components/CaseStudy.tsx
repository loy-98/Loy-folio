import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowLeft, ChevronRight, ExternalLink } from "lucide-react";
import { projects } from "../data/projects";
import { useEffect } from "react";

export default function CaseStudy() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);

  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a] text-white">
        <h1 className="mb-4 text-4xl font-bold">Project Not Found</h1>
        <Link to="/" className="text-white/60 hover:text-white">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-white selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 flex w-full items-center justify-between px-6 py-8 mix-blend-difference">
        <Link 
          to="/" 
          className="flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-xs font-bold tracking-tight text-white transition-all hover:scale-105 hover:bg-white hover:text-black"
        >
          <ArrowLeft size={14} />
          Back to Work
        </Link>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-[90vh] w-full flex flex-col">
        <motion.div 
          style={{ scale, opacity }}
          className="absolute inset-0 overflow-hidden"
        >
          <img 
            src={project.image} 
            alt={project.title} 
            className="h-full w-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="relative z-10 flex flex-1 flex-col justify-end px-6 pb-20 pt-40 md:px-12 lg:px-24">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <span className="mb-4 block text-xs font-bold tracking-[0.4em] uppercase text-white/60">
              {project.category}
            </span>
            <h1 className="mb-8 py-2 text-5xl font-bold leading-[0.9] tracking-tighter sm:text-7xl md:text-8xl lg:text-[10vw] break-words">
              {project.title.toUpperCase()}
            </h1>
            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-xs font-bold tracking-[0.2em] uppercase text-black transition-transform hover:scale-105"
              >
                View Live Project
                <ExternalLink size={14} />
              </motion.a>
            )}
          </motion.div>
        </div>
      </header>

      {/* Project Overview */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-12 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-[1fr_350px]">
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-white/40">Overview</h2>
              <p className="text-2xl leading-tight font-medium md:text-4xl">
                {project.fullDescription}
              </p>
            </div>

            <div className="grid gap-12 sm:grid-cols-2">
              <div className="space-y-4">
                <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-white/40">The Challenge</h3>
                <p className="whitespace-pre-wrap text-lg leading-relaxed text-white/70">{project.challenge}</p>
              </div>
              <div className="space-y-4">
                <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-white/40">The Solution</h3>
                <p className="whitespace-pre-wrap text-lg leading-relaxed text-white/70">{project.solution}</p>
              </div>
            </div>
          </div>

          <aside className="space-y-12 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <div className="space-y-2">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/40">Role</h4>
              <p className="text-lg font-medium">{project.role}</p>
            </div>
            {project.team && (
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/40">Team</h4>
                <p className="text-lg font-medium">{project.team}</p>
              </div>
            )}
            <div className="space-y-2">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/40">Duration</h4>
              <p className="text-lg font-medium">{project.duration}</p>
            </div>
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/40">Tools</h4>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span key={tool} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Full Width Image Placeholder */}
      <section className="px-6 md:px-12 lg:px-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-white/5 aspect-[16/9] flex items-center justify-center">
          {project.processImage ? (
            <img 
              src={project.processImage} 
              alt="Process Visualization" 
              className="h-full w-full object-contain"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/10">
              [Process Visualization Placeholder]
            </div>
          )}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <h2 className="mb-20 text-sm font-bold tracking-[0.2em] uppercase text-white/40">Design Process</h2>
          
          {project.processFlows && (
            <div className="mb-20 flex flex-wrap gap-4">
              {project.processFlows.map((flow) => (
                <span key={flow} className="rounded-full border border-white/10 bg-white/5 px-6 py-2 text-sm font-medium text-white/60">
                  {flow}
                </span>
              ))}
            </div>
          )}

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {project.process.map((step, index) => (
              <motion.div 
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group space-y-6 rounded-2xl border border-white/5 bg-white/5 p-8 transition-colors hover:bg-white/10"
              >
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-white/20">Step 0{index + 1}</span>
                <h3 className="text-xl font-bold tracking-tight">{step.title}</h3>
                <p className="text-base leading-relaxed text-white/60">{step.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Storyboarding Section */}
      {project.storyboarding && (
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <h2 className="mb-12 text-sm font-bold tracking-[0.2em] uppercase text-white/40">Storyboarding</h2>
            <div className="grid gap-16 lg:grid-cols-[400px_1fr]">
              <p className="text-xl leading-relaxed text-white/60">
                {project.storyboarding.content}
              </p>
              <div className="overflow-hidden rounded-[2rem] bg-white p-8 md:p-12">
                <img 
                  src={project.storyboarding.image} 
                  alt="Storyboard" 
                  className="w-full h-auto origin-center"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>
      )}
      {project.keyFeatures && (
        <section className="py-24 md:py-48">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <h2 className="mb-24 text-sm font-bold tracking-[0.2em] uppercase text-white/40">Key Features</h2>
            
            {project.keyFeatures.some(f => f.image) ? (
              <div className="grid gap-16">
                {project.keyFeatures.map((feature, index) => (
                  <motion.div 
                    key={feature.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="py-12"
                  >
                    <div className={`flex flex-col gap-16 lg:flex-row lg:items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                      <div className="flex-1 space-y-8">
                        <h3 
                          className="text-4xl font-bold tracking-tighter md:text-6xl lg:text-7xl"
                          style={{ color: project.accentColor || 'white' }}
                        >
                          {feature.title}
                        </h3>
                        <p className="text-xl leading-relaxed text-white/60 md:text-2xl">
                          {feature.content}
                        </p>
                      </div>
                      
                      <div className="flex flex-1 justify-center lg:justify-end">
                        <div className="relative w-full max-w-[320px] overflow-hidden aspect-[9/16]">
                          {feature.image ? (
                            <img 
                              src={feature.image} 
                              alt={feature.title} 
                              className="h-full w-full object-contain"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center font-mono text-[10px] uppercase tracking-[0.3em] text-white/10">
                              [Feature Visualization]
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="grid gap-8 md:grid-cols-2">
                {project.keyFeatures.map((feature, index) => (
                  <motion.div 
                    key={feature.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    className="rounded-[2rem] bg-[#141414] p-12 lg:p-16"
                  >
                    <h3 
                      className="mb-8 text-3xl font-bold tracking-tighter md:text-4xl"
                      style={{ color: project.accentColor || 'white' }}
                    >
                      {feature.title}
                    </h3>
                    <p className="text-lg leading-relaxed text-white/60 md:text-xl">
                      {feature.content}
                    </p>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Extra Sections */}
      {project.extraSections && project.extraSections.map((section, index) => (
        <section 
          key={index} 
          className={`py-24 md:py-48 ${section.darkBg ? 'bg-black' : ''}`}
        >
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <div className="mb-20 max-w-3xl">
              <h2 className="mb-8 text-4xl font-bold tracking-tighter md:text-6xl">{section.title}</h2>
              {section.content && (
                <p className="text-xl leading-relaxed text-white/60 md:text-2xl whitespace-pre-wrap">
                  {section.content}
                </p>
              )}
            </div>
            {section.image && (
              <div className="overflow-hidden rounded-[2rem] bg-white/5">
                <img 
                  src={section.image} 
                  alt={section.title} 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}
          </div>
        </section>
      ))}

      {/* Design System Section */}
      {project.designSystem && (
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <h2 className="mb-20 text-sm font-bold tracking-[0.2em] uppercase text-white/40">Design System</h2>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="rounded-[2rem] bg-[#141414] p-12">
                <h3 className="mb-8 text-xs font-bold tracking-[0.2em] uppercase text-white/40">Colors</h3>
                <div className="flex gap-4">
                  {project.designSystem.colors.map((color) => (
                    <div 
                      key={color} 
                      className="h-12 w-12 rounded-full border border-white/10"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>
              </div>
              <div className="rounded-[2rem] bg-[#141414] p-12">
                <h3 className="mb-8 text-xs font-bold tracking-[0.2em] uppercase text-white/40">Components</h3>
                <div className="flex flex-wrap gap-2">
                  {project.designSystem.components.map((comp) => (
                    <span key={comp} className="text-lg font-medium text-white/60">{comp}{comp !== project.designSystem?.components[project.designSystem.components.length - 1] ? ',' : ''}</span>
                  ))}
                </div>
              </div>
              <div className="rounded-[2rem] bg-[#141414] p-12">
                <h3 className="mb-8 text-xs font-bold tracking-[0.2em] uppercase text-white/40">Font</h3>
                <p className="text-3xl font-bold tracking-tight">{project.designSystem.font}</p>
              </div>
            </div>

            {project.designSystemImage && (
              <div className="mt-20 overflow-hidden rounded-[2rem] bg-white/5 aspect-[16/9] flex items-center justify-center">
                <img 
                  src={project.designSystemImage} 
                  alt="Design System Screens" 
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}
          </div>
        </section>
      )}

      {/* Interactive Prototype Section */}
      {project.prototypeUrl && (
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <h2 className="mb-20 text-sm font-bold tracking-[0.2em] uppercase text-white/40">Interactive Prototype</h2>
            <div className="relative w-full overflow-hidden rounded-[2rem] bg-white/5 aspect-video">
              <iframe 
                style={{ border: '1px solid rgba(255, 255, 255, 0.1)' }}
                width="100%" 
                height="100%" 
                src={project.prototypeUrl} 
                allowFullScreen
                className="absolute inset-0"
              ></iframe>
            </div>
          </div>
        </section>
      )}

      {/* Outcomes & Impact Section */}
      {project.outcomes && (
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <h2 className="mb-20 text-sm font-bold tracking-[0.2em] uppercase text-white/40">Outcomes & Impact</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {project.outcomes.map((outcome, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl border border-white/5 bg-white/5 p-8"
                >
                  <p className="text-base font-medium leading-relaxed text-white/80">{outcome}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section className="py-24 md:py-48">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="mb-8 text-4xl font-bold tracking-tighter md:text-6xl">Interested in working together?</h2>
          <p className="mb-12 text-lg text-white/60">I'm always open to discussing new projects and design opportunities.</p>
          <Link 
            to="/"
            className="inline-block rounded-xl bg-[#FF6321] px-8 py-4 text-sm font-bold tracking-[0.1em] uppercase transition-transform hover:scale-105"
          >
            View More Projects
          </Link>
        </div>
      </section>

      {/* Next Project */}
      <section className="border-t border-white/10 py-32">
        <div className="mx-auto max-w-7xl px-6 text-center md:px-12">
          <h2 className="mb-8 text-sm font-bold tracking-[0.2em] uppercase text-white/40">Next Project</h2>
          <Link 
            to={`/work/${projects[(projects.indexOf(project) + 1) % projects.length].id}`}
            className="group inline-block"
          >
            <h3 className="mb-4 text-5xl font-bold tracking-tighter transition-transform group-hover:scale-105 sm:text-7xl md:text-8xl">
              {projects[(projects.indexOf(project) + 1) % projects.length].title}
            </h3>
            <div className="flex items-center justify-center gap-2 text-white/40 transition-colors group-hover:text-white">
              <span className="text-sm font-bold tracking-[0.2em] uppercase">View Case Study</span>
              <ChevronRight size={20} />
            </div>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 text-center">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-white/20">
          © 2026 Homoloy Turung — All Rights Reserved
        </p>
      </footer>
    </div>
  );
}
