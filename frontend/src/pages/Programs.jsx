import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const categories = ["All", "Education", "Health", "Women", "Environment", "Community"];

const programsData = [
  { title: "Education for All", category: "Education", desc: "Providing children with access to quality education.", impact: 1500, image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=800&q=80" },
  { title: "Kids Health Checkup", category: "Health", desc: "Free health checkups for children in underserved areas.", impact: 1200, image: "https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&w=800&q=80" },
  { title: "Women Skill Training", category: "Women", desc: "Skills training for women to empower them economically.", impact: 800, image: "https://images.unsplash.com/photo-1586488952631-5731aaa6d584?auto=format&fit=crop&w=800&q=80" },
  { title: "Tree Plantation Drive", category: "Environment", desc: "Planting trees for a greener, healthier future.", impact: 4500, image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=800&q=80" },
  { title: "Community Outreach", category: "Community", desc: "Local community engagement and support programs.", impact: 900, image: "https://images.unsplash.com/photo-1502741126161-b048400d086f?auto=format&fit=crop&w=800&q=80" },
  { title: "Adult Literacy", category: "Education", desc: "Improving adult literacy levels across rural areas.", impact: 700, image: "https://images.unsplash.com/photo-1518933165971-611dbc9c412d?auto=format&fit=crop&w=800&q=80" },
  { title: "Health Awareness Camp", category: "Health", desc: "Health education and hygiene workshops.", impact: 1300, image: "https://images.unsplash.com/photo-1587502536263-3f39d74b27db?auto=format&fit=crop&w=800&q=80" },
  { title: "Women Health Workshops", category: "Women", desc: "Health programs dedicated to women's wellbeing.", impact: 600, image: "https://images.unsplash.com/photo-1531898418864-54d4cf4a5c8d?auto=format&fit=crop&w=800&q=80" },
  { title: "Clean River Campaign", category: "Environment", desc: "River cleaning and plastic removal initiative.", impact: 3500, image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80" },
  { title: "Community Food Drive", category: "Community", desc: "Providing meals to underprivileged families.", impact: 2000, image: "https://images.unsplash.com/photo-1516569424079-89d7a09303d5?auto=format&fit=crop&w=800&q=80" },
];

const categoryColors = {
  Education: "#3B82F6",
  Health: "#EF4444",
  Women: "#EC4899",
  Environment: "#22C55E",
  Community: "#F59E0B",
};

/* Animated counter */
const Counter = ({ target }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let n = 0;
    const step = Math.ceil(target / 50);
    const id = setInterval(() => {
      n += step;
      if (n >= target) { setCount(target); clearInterval(id); }
      else setCount(n);
    }, 25);
    return () => clearInterval(id);
  }, [started, target]);

  return <span ref={ref}>{count.toLocaleString()}+</span>;
};

const Programs = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [fade, setFade] = useState(true);
  const [selectedProgram, setSelectedProgram] = useState(null);

  const filtered = activeCategory === "All"
    ? programsData
    : programsData.filter(p => p.category === activeCategory);

  const changeSlide = (dir) => {
    setFade(false);
    setTimeout(() => {
      setCurrentSlide(prev =>
        dir === "next"
          ? (prev + 1) % filtered.length
          : prev === 0 ? filtered.length - 1 : prev - 1
      );
      setFade(true);
    }, 400);
  };

  useEffect(() => {
    setCurrentSlide(0);
  }, [activeCategory]);

  useEffect(() => {
    const t = setInterval(() => changeSlide("next"), 4000);
    return () => clearInterval(t);
  }, [filtered]);

  return (
    <div className="w-full min-h-screen bg-[#f8f6f1] font-sans overflow-x-hidden">

      {/* ── HERO ────────────────────────────────── */}
      <section className="relative h-[55vh] flex items-center justify-center text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1920&q=80"
          alt="MPSB Programs"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1f0f]/90 via-[#0a1f0f]/70 to-[#0a1f0f]/95" />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#d4a843] to-transparent opacity-60" />

        <div className="relative z-10 text-center px-6">
          <motion.p
            className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.3em] mb-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            What We Do
          </motion.p>
          <motion.h1
            className="text-5xl md:text-7xl font-black mb-4 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Our <span className="text-[#d4a843]">Programs</span>
          </motion.h1>
          <motion.p
            className="text-white/65 text-lg max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            Making a difference in communities across India
          </motion.p>
        </div>
      </section>

      {/* ── CATEGORY FILTERS ────────────────────── */}
      <section className="sticky top-[72px] z-40 bg-white/90 backdrop-blur-xl border-b border-[#0a1f0f]/10 py-4 px-6">
        <div className="max-w-4xl mx-auto flex justify-center gap-3 flex-wrap">
          {categories.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#0a1f0f] text-[#d4a843] shadow-lg"
                  : "bg-[#f8f6f1] text-[#0a1f0f]/60 hover:bg-[#0a1f0f]/10"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </section>

      {/* ── MAIN CONTENT ────────────────────────── */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-start">

          {/* Slider */}
          <div className="sticky top-36">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl">
              {filtered.length > 0 && (
                <>
                  <img
                    src={filtered[currentSlide].image}
                    alt={filtered[currentSlide].title}
                    className={`w-full h-full object-cover transition-opacity duration-500 ${fade ? "opacity-100" : "opacity-0"}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f0f]/80 via-transparent to-transparent" />

                  {/* Slide info */}
                  <div className={`absolute bottom-0 left-0 right-0 p-6 transition-opacity duration-500 ${fade ? "opacity-100" : "opacity-0"}`}>
                    <span
                      className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-2 text-white"
                      style={{ backgroundColor: categoryColors[filtered[currentSlide].category] || "#888" }}
                    >
                      {filtered[currentSlide].category}
                    </span>
                    <h3 className="text-white text-xl font-black">{filtered[currentSlide].title}</h3>
                    <p className="text-white/70 text-sm mt-1">{filtered[currentSlide].desc}</p>
                  </div>

                  {/* Nav arrows */}
                  <button
                    onClick={() => changeSlide("prev")}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-200"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() => changeSlide("next")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-200"
                  >
                    <ChevronRight size={18} />
                  </button>

                  {/* Dots */}
                  <div className="absolute bottom-3 right-4 flex gap-1.5">
                    {filtered.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => { setFade(false); setTimeout(() => { setCurrentSlide(i); setFade(true); }, 400); }}
                        className={`transition-all duration-300 rounded-full ${i === currentSlide ? "w-5 h-1.5 bg-[#d4a843]" : "w-1.5 h-1.5 bg-white/40"}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Cards grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            <AnimatePresence mode="wait">
              {filtered.map((prog, i) => (
                <motion.div
                  key={prog.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  whileHover={{ y: -5 }}
                  onClick={() => setSelectedProgram(prog)}
                  className="bg-white rounded-2xl p-5 border border-[#0a1f0f]/8 cursor-pointer hover:shadow-xl hover:border-[#d4a843]/40 transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full text-white"
                      style={{ backgroundColor: categoryColors[prog.category] || "#888" }}
                    >
                      {prog.category}
                    </span>
                  </div>
                  <h3 className="text-[#0a1f0f] font-black text-sm mb-2">{prog.title}</h3>
                  <p className="text-[#0a1f0f]/50 text-xs leading-relaxed mb-4">{prog.desc}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-[#d4a843] font-black text-2xl">
                      <Counter target={prog.impact} />
                    </span>
                    <span className="text-[#0a1f0f]/35 text-xs">people served</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── MODAL ───────────────────────────────── */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-[#0a1f0f]/75 backdrop-blur-sm" onClick={() => setSelectedProgram(null)} />
            <motion.div
              className="relative bg-white rounded-3xl overflow-hidden max-w-md w-full shadow-2xl"
              initial={{ scale: 0.85, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 30 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <div className="relative h-48 overflow-hidden">
                <img src={selectedProgram.image} alt={selectedProgram.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f0f]/60 to-transparent" />
                <button
                  onClick={() => setSelectedProgram(null)}
                  className="absolute top-3 right-3 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-all"
                >
                  <X size={16} />
                </button>
                <span
                  className="absolute bottom-3 left-4 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full text-white"
                  style={{ backgroundColor: categoryColors[selectedProgram.category] || "#888" }}
                >
                  {selectedProgram.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-[#0a1f0f] font-black text-xl mb-2">{selectedProgram.title}</h3>
                <p className="text-[#0a1f0f]/60 text-sm leading-relaxed mb-5">{selectedProgram.desc}</p>
                <div className="bg-[#f8f6f1] rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[#0a1f0f]/40 text-xs uppercase tracking-wider font-bold">Total Impact</p>
                    <p className="text-[#d4a843] font-black text-2xl">{selectedProgram.impact.toLocaleString()}+</p>
                  </div>
                  <div className="text-[#0a1f0f]/25 text-xs text-right">People Served</div>
                </div>
                <button
                  onClick={() => setSelectedProgram(null)}
                  className="w-full mt-4 py-3 rounded-full bg-[#0a1f0f] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#1a3a1f] transition-all duration-300"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Programs;
