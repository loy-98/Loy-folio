import { motion, useMotionValue } from "motion/react";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { projects } from "../data/projects";

export default function Work() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(3);
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsToShow(1);
      } else if (window.innerWidth < 1024) {
        setItemsToShow(2);
      } else {
        setItemsToShow(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = () => {
    if (currentIndex < projects.length - itemsToShow) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const canGoNext = currentIndex < projects.length - itemsToShow;
  const canGoPrev = currentIndex > 0;

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col justify-center px-6 pt-40 pb-20">
      <div className="mb-16 flex items-center justify-between">
        <motion.h2 
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold tracking-tight md:text-5xl"
        >
          MY WORK
        </motion.h2>
      </div>

      <div className="relative">
        {/* Navigation Arrows (Desktop) */}
        <div className="absolute -left-6 top-1/2 z-20 hidden -translate-y-1/2 lg:block">
          <button 
            onClick={prevSlide}
            disabled={!canGoPrev}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-black/50 backdrop-blur-md transition-all hover:bg-white hover:text-black disabled:opacity-0"
          >
            <ChevronLeft size={24} />
          </button>
        </div>
        <div className="absolute -right-6 top-1/2 z-20 hidden -translate-y-1/2 lg:block">
          <button 
            onClick={nextSlide}
            disabled={!canGoNext}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-black/50 backdrop-blur-md transition-all hover:bg-white hover:text-black disabled:opacity-0"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="overflow-hidden px-1">
          <motion.div 
            ref={containerRef}
            drag="x"
            dragConstraints={{ left: -((projects.length - itemsToShow) * (containerRef.current?.offsetWidth || 0) / itemsToShow), right: 0 }}
            onDragEnd={(_, info) => {
              const threshold = 50;
              if (info.offset.x < -threshold && canGoNext) nextSlide();
              else if (info.offset.x > threshold && canGoPrev) prevSlide();
            }}
            animate={{ x: `-${currentIndex * (100 / itemsToShow)}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="flex gap-4 md:gap-6 cursor-grab active:cursor-grabbing"
          >
            {projects.map((project) => (
              <motion.div
                key={project.id}
                className="min-w-0 flex-shrink-0"
                style={{ width: `calc(${(100 / itemsToShow)}% - ${(itemsToShow - 1) * (window.innerWidth < 768 ? 16 : 24) / itemsToShow}px)` }}
              >
                <div className="group">
                  <Link to={`/work/${project.id}`} className="block">
                    <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-2xl bg-white/5">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-100"
                        referrerPolicy="no-referrer"
                        draggable={false}
                      />
                      <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-black">
                        <ExternalLink size={18} />
                      </div>
                    </div>
                    
                    <span className="mb-2 block text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase">
                      {project.category}
                    </span>
                    <h3 className="mb-3 text-2xl font-bold transition-colors group-hover:text-white/80">{project.title}</h3>
                    <p className="text-sm leading-relaxed text-white/60 line-clamp-3">
                      {project.description}
                    </p>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Navigation Dots (Mobile) */}
        <div className="mt-12 flex justify-center gap-2 lg:hidden">
          {Array.from({ length: projects.length - itemsToShow + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                currentIndex === i ? "w-8 bg-white" : "w-2 bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
