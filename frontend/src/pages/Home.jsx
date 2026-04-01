import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { Users, Heart, Leaf, BookOpen, Shield, Globe } from "lucide-react";

/* ── Reusable animation variants ─────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

/* ── Animated counter ─────────────────────────────────────── */
const Counter = ({ target, suffix = "+" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = parseInt(target.replace(/\D/g, ""));
    const duration = 1800;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
};

/* ── Programs data ─────────────────────────────────────────── */
const programs = [
  { icon: <Users size={28} />, title: "Women Empowerment", desc: "Skill development, education, and financial independence for women." },
  { icon: <BookOpen size={28} />, title: "Education for All", desc: "Quality learning resources for underprivileged children." },
  { icon: <Leaf size={28} />, title: "Environmental Protection", desc: "Tree plantation and sustainability awareness campaigns." },
  { icon: <Heart size={28} />, title: "Child Welfare", desc: "Better health, nutrition, and opportunity for every child." },
  { icon: <Shield size={28} />, title: "Healthcare Support", desc: "Free health camps and medical assistance for those in need." },
  { icon: <Globe size={28} />, title: "Rural Development", desc: "Uplifting living standards in rural communities." },
];

/* ── Testimonials ─────────────────────────────────────────── */
const testimonials = [
  { name: "Priya Sharma", role: "Program Beneficiary", quote: "MPSB Foundation changed my daughter's life by giving her access to quality education she never would have had." },
  { name: "Mohammed Irfan", role: "Volunteer", quote: "Volunteering here has been the most meaningful work I've ever done. The team is passionate and the impact is real." },
  { name: "Sunita Devi", role: "Women Empowerment Graduate", quote: "The skills training I received helped me start my own business. I am truly grateful to this foundation." },
];

const Home = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % testimonials.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="w-full overflow-x-hidden font-sans bg-[#f8f6f1]">

      {/* ════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center text-center text-white overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1920&q=80"
          alt="MPSB Foundation — empowering communities"
          className="absolute inset-0 w-full h-full object-cover scale-105"
          style={{ animation: "slowZoom 20s ease-in-out infinite alternate" }}
        />

        {/* layered overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1f0f]/85 via-[#0a1f0f]/60 to-[#0a1f0f]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1f0f]/40 via-transparent to-[#0a1f0f]/40" />

        {/* decorative gold lines */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#d4a843] to-transparent opacity-60" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#d4a843] to-transparent opacity-60" />

        {/* floating orbs */}
        <div className="absolute w-[500px] h-[500px] rounded-full bg-[#1a4a25]/30 blur-[80px] top-0 -left-32 pointer-events-none" />
        <div className="absolute w-[400px] h-[400px] rounded-full bg-[#d4a843]/10 blur-[80px] bottom-10 right-0 pointer-events-none" />

        <div className="relative z-10 px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full border border-[#d4a843]/40 bg-[#d4a843]/10 text-[#d4a843] text-xs font-bold uppercase tracking-[0.2em]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4a843] animate-pulse" />
            Transforming Lives Since 2015
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15 }}
            className="text-5xl md:text-7xl font-black mb-6 leading-[1.08] tracking-tight"
          >
            Together We Can <br />
            <span className="relative inline-block text-[#d4a843]">
              Make a Difference
              <span className="absolute -bottom-2 left-0 w-full h-[3px] bg-[#d4a843]/40 rounded-full" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-2xl mx-auto mb-10 text-white/75 text-xl leading-relaxed"
          >
            Empowering communities through education, healthcare, and sustainable development. Every action creates a ripple of lasting change.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex justify-center gap-5 flex-wrap"
          >
            <Link to="/programs">
              <button className="px-9 py-4 rounded-full font-bold text-[#0a1f0f] bg-[#d4a843] hover:bg-[#f0c96e] shadow-[0_0_30px_rgba(212,168,67,0.5)] hover:shadow-[0_0_50px_rgba(212,168,67,0.6)] transition-all duration-300 text-sm uppercase tracking-wider">
                Explore Programs
              </button>
            </Link>
            <Link to="/volunteer">
              <button className="px-9 py-4 rounded-full font-bold text-white border border-white/30 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 text-sm uppercase tracking-wider">
                Volunteer with Us
              </button>
            </Link>
          </motion.div>
        </div>

        {/* scroll hint */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-white text-xs uppercase tracking-[0.3em]">Scroll</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-white to-transparent" />
        </motion.div>
      </section>

      {/* ════════════════════════════════════════════
          MISSION STRIP
      ════════════════════════════════════════════ */}
      <section className="py-20 px-6 bg-[#0a1f0f] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.3em] mb-4">Our Mission</p>
            <h2 className="text-3xl md:text-5xl font-black leading-tight mb-6">
              Uplift. Empower. Sustain.
            </h2>
            <p className="text-white/65 text-lg leading-relaxed max-w-2xl mx-auto">
              We aim to uplift underprivileged communities by providing access to education, healthcare, and skill development — creating self-reliant individuals and resilient societies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          IMPACT STATS
      ════════════════════════════════════════════ */}
      <section className="py-20 bg-[#d4a843] text-[#0a1f0f]">
        <motion.div
          className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-6 text-center"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {[
            { num: "5000", suffix: "+", label: "Lives Impacted" },
            { num: "200", suffix: "+", label: "Health Camps" },
            { num: "1000", suffix: "+", label: "Volunteers" },
            { num: "15", suffix: "+", label: "Active Programs" },
          ].map((s, i) => (
            <motion.div key={i} variants={fadeUp} className="group">
              <div className="text-4xl md:text-6xl font-black mb-2">
                <Counter target={s.num} suffix={s.suffix} />
              </div>
              <p className="text-[#0a1f0f]/70 font-semibold text-sm uppercase tracking-wider">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ════════════════════════════════════════════
          PROGRAMS GRID
      ════════════════════════════════════════════ */}
      <section className="py-24 px-6 bg-[#f8f6f1]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.3em] mb-3">What We Do</p>
            <h2 className="text-3xl md:text-5xl font-black text-[#0a1f0f]">Our Programs</h2>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {programs.map((p, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -8, boxShadow: "0 20px 60px rgba(10,31,15,0.15)" }}
                className="group bg-white rounded-2xl p-8 border border-[#0a1f0f]/8 transition-all duration-300 cursor-pointer"
              >
                <div className="w-14 h-14 rounded-xl bg-[#0a1f0f] flex items-center justify-center text-[#d4a843] mb-6 group-hover:scale-110 transition-transform duration-300">
                  {p.icon}
                </div>
                <h3 className="text-lg font-bold text-[#0a1f0f] mb-3">{p.title}</h3>
                <p className="text-[#0a1f0f]/55 text-sm leading-relaxed">{p.desc}</p>
                <div className="mt-6 flex items-center gap-2 text-[#d4a843] text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Learn More <span>→</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-12">
            <Link to="/programs">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-10 py-4 rounded-full bg-[#0a1f0f] text-white font-bold uppercase tracking-wider text-sm hover:bg-[#1a3a1f] transition-all duration-300 shadow-lg"
              >
                View All Programs
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          TESTIMONIALS
      ════════════════════════════════════════════ */}
      <section className="py-24 bg-[#0a1f0f] px-6 overflow-hidden">
        <div className="max-w-3xl mx-auto text-center">
          <motion.p
            className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.3em] mb-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Voices of Impact
          </motion.p>
          <motion.h2
            className="text-3xl md:text-4xl font-black text-white mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Stories That Inspire
          </motion.h2>

          <div className="relative min-h-[220px]">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                className="absolute inset-0 flex flex-col items-center justify-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: i === activeTestimonial ? 1 : 0, y: i === activeTestimonial ? 0 : 20 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <p className="text-white/80 text-xl italic leading-relaxed mb-8">"{t.quote}"</p>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-[#d4a843] font-bold text-sm">{t.name}</span>
                  <span className="text-white/40 text-xs uppercase tracking-wider">{t.role}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === activeTestimonial ? "w-6 h-2 bg-[#d4a843]" : "w-2 h-2 bg-white/25"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          CTA BANNER
      ════════════════════════════════════════════ */}
      <section className="relative py-28 px-6 overflow-hidden bg-[#f8f6f1]">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "radial-gradient(#0a1f0f 1px, transparent 1px)", backgroundSize: "24px 24px" }} />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.h2
            className="text-4xl md:text-5xl font-black text-[#0a1f0f] mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Be the Change <br />
            <span className="text-[#d4a843]">You Wish to See</span>
          </motion.h2>
          <motion.p
            className="text-[#0a1f0f]/55 text-lg mb-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Join thousands of volunteers and supporters making a lasting difference across India.
          </motion.p>
          <motion.div
            className="flex justify-center gap-5 flex-wrap"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link to="/volunteer">
              <button className="px-10 py-4 rounded-full bg-[#0a1f0f] text-white font-bold uppercase tracking-wider text-sm hover:bg-[#1a3a1f] transition-all duration-300 shadow-xl">
                Become a Volunteer
              </button>
            </Link>
            <Link to="/contact">
              <button className="px-10 py-4 rounded-full border-2 border-[#0a1f0f] text-[#0a1f0f] font-bold uppercase tracking-wider text-sm hover:bg-[#0a1f0f] hover:text-white transition-all duration-300">
                Get in Touch
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════════ */}
      <footer className="bg-[#060f08] text-white py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-10 mb-10 pb-10 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#d4a843] flex items-center justify-center">
                  <span className="text-[#0a1f0f] font-black text-sm">M</span>
                </div>
                <div>
                  <p className="font-black text-lg tracking-widest">MPSB</p>
                  <p className="text-[8px] text-[#d4a843] uppercase tracking-[0.2em] font-semibold">Foundation</p>
                </div>
              </div>
              <p className="text-white/45 text-sm leading-relaxed">Building a better society through education, healthcare, and sustainable community empowerment.</p>
            </div>
            <div>
              <p className="text-[#d4a843] text-xs uppercase tracking-[0.2em] font-bold mb-4">Quick Links</p>
              <div className="flex flex-col gap-3">
                {[
                  { label: "Home", path: "/" },
                  { label: "About Us", path: "/about" },
                  { label: "Programs", path: "/programs" },
                  { label: "Volunteer", path: "/volunteer" },
                  { label: "Contact", path: "/contact" },
                ].map((l, i) => (
                  <Link key={i} to={l.path} className="text-white/50 hover:text-[#d4a843] text-sm transition-colors duration-200">{l.label}</Link>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[#d4a843] text-xs uppercase tracking-[0.2em] font-bold mb-4">Contact</p>
              <div className="flex flex-col gap-2 text-white/50 text-sm">
                <p>Lucknow, Uttar Pradesh, India</p>
                <p>contact@mpsbfoundation.org</p>
                <p>+91 98765 43210</p>
              </div>
            </div>
          </div>
          {/* Social Icons */}
          <div className="flex justify-center gap-4 mb-6">
            {/* LinkedIn — replace href="#" with your LinkedIn URL */}
            <a
              href="https://www.linkedin.com/in/satyam-savita-50b682289/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-[#d4a843] hover:border-[#d4a843]/50 transition-all duration-300 group"
              aria-label="LinkedIn"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>

            {/* Instagram — replace href="#" with your Instagram URL */}
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-[#d4a843] hover:border-[#d4a843]/50 transition-all duration-300"
              aria-label="Instagram"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>

            {/* Facebook — replace href="#" with your Facebook URL */}
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-[#d4a843] hover:border-[#d4a843]/50 transition-all duration-300"
              aria-label="Facebook"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>

          <div className="text-center text-white/25 text-xs uppercase tracking-widest">
            © 2026 MPSB Foundation. All Rights Reserved.
          </div>
        </div>
      </footer>

      {/* global keyframes */}
      <style>{`
        @keyframes slowZoom {
          from { transform: scale(1.05); }
          to   { transform: scale(1.12); }
        }
      `}</style>
    </div>
  );
};

export default Home;
