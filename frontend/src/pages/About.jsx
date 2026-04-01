import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Eye, Target, Heart, Award, Users, Globe } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const values = [
  { icon: <Heart size={22} />, title: "Compassion", desc: "We lead with empathy in every action we take." },
  { icon: <Target size={22} />, title: "Impact", desc: "Every program is designed for measurable, lasting change." },
  { icon: <Users size={22} />, title: "Community", desc: "Rooted in the communities we serve, always." },
  { icon: <Award size={22} />, title: "Integrity", desc: "Transparent, accountable, and honest in all we do." },
  { icon: <Globe size={22} />, title: "Sustainability", desc: "We build solutions that last beyond our presence." },
  { icon: <Eye size={22} />, title: "Vision", desc: "A future where opportunity is equal for all." },
];

const team = [
  { name: "Dr. Mohd. Arif Khan", role: "Founder & Chairman", initials: "MA" },
  { name: "Sunita Verma", role: "Executive Director", initials: "SV" },
  { name: "Rajesh Patel", role: "Head of Programs", initials: "RP" },
  { name: "Fatima Siddiqui", role: "Community Lead", initials: "FS" },
];

const About = () => {
  return (
    <div className="w-full overflow-x-hidden bg-[#f8f6f1] font-sans">

      {/* ── HERO ────────────────────────────────── */}
      <section className="relative min-h-[70vh] flex items-center justify-center text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1920&q=80"
          alt="About MPSB Foundation"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1f0f]/90 via-[#0a1f0f]/70 to-[#0a1f0f]/95" />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#d4a843] to-transparent opacity-60" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.p
            className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.3em] mb-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Who We Are
          </motion.p>
          <motion.h1
            className="text-5xl md:text-7xl font-black mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            About <span className="text-[#d4a843]">MPSB Foundation</span>
          </motion.h1>
          <motion.p
            className="text-white/65 text-xl max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            A non-profit organization working at the grassroots to uplift communities through education, healthcare, and social empowerment.
          </motion.p>
        </div>
      </section>

      {/* ── OUR STORY ───────────────────────────── */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.3em] mb-3">Our Story</p>
            <h2 className="text-3xl md:text-4xl font-black text-[#0a1f0f] mb-6 leading-tight">
              A Decade of <br />Purposeful Action
            </h2>
            <p className="text-[#0a1f0f]/60 text-base leading-relaxed mb-5">
              MPSB Social and Educational Foundation was born from a simple belief — that every person, regardless of their background, deserves access to education, healthcare, and dignity.
            </p>
            <p className="text-[#0a1f0f]/60 text-base leading-relaxed mb-5">
              Founded in 2015 in Lucknow, Uttar Pradesh, we began with a single literacy program serving 30 children. Today, we run over 15 programs across education, health, women empowerment, environment, and rural development — touching over 5,000 lives.
            </p>
            <p className="text-[#0a1f0f]/60 text-base leading-relaxed">
              Our work is guided by the communities we serve. We listen, adapt, and grow — because real change is built from within.
            </p>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=800&q=80"
                alt="MPSB Foundation team working in community"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f0f]/50 to-transparent" />
            </div>
            {/* floating stat card */}
            <div className="absolute -bottom-6 -left-6 bg-[#d4a843] rounded-xl p-5 shadow-2xl">
              <p className="text-[#0a1f0f] text-3xl font-black">10+</p>
              <p className="text-[#0a1f0f]/70 text-xs font-bold uppercase tracking-wider">Years of Impact</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── MISSION & VISION ───────────────────── */}
      <section className="py-24 px-6 bg-[#0a1f0f]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.3em] mb-3">Our Direction</p>
            <h2 className="text-3xl md:text-5xl font-black text-white">Mission & Vision</h2>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-6"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            {[
              {
                icon: <Target size={28} />,
                label: "Our Mission",
                text: "To uplift underprivileged communities by providing equitable access to quality education, preventive healthcare, and sustainable livelihood opportunities — empowering individuals to build better futures."
              },
              {
                icon: <Eye size={28} />,
                label: "Our Vision",
                text: "A society where every person — regardless of gender, caste, or economic background — has the freedom and resources to live with dignity, purpose, and opportunity."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-[#d4a843]/40 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#d4a843] flex items-center justify-center text-[#0a1f0f] mb-5">
                  {item.icon}
                </div>
                <p className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.2em] mb-3">{item.label}</p>
                <p className="text-white/65 text-base leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── VALUES ──────────────────────────────── */}
      <section className="py-24 px-6 bg-[#f8f6f1]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.3em] mb-3">What Guides Us</p>
            <h2 className="text-3xl md:text-5xl font-black text-[#0a1f0f]">Our Core Values</h2>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 md:grid-cols-3 gap-5"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            {values.map((v, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="bg-white rounded-2xl p-7 border border-[#0a1f0f]/8 transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#0a1f0f] text-[#d4a843] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  {v.icon}
                </div>
                <h3 className="font-bold text-[#0a1f0f] text-base mb-2">{v.title}</h3>
                <p className="text-[#0a1f0f]/50 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TEAM ────────────────────────────────── */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.3em] mb-3">The People Behind It</p>
            <h2 className="text-3xl md:text-5xl font-black text-[#0a1f0f]">Our Leadership</h2>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 md:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            {team.map((member, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="text-center group"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-[#0a1f0f] flex items-center justify-center text-[#d4a843] text-xl font-black group-hover:bg-[#d4a843] group-hover:text-[#0a1f0f] transition-all duration-300">
                  {member.initials}
                </div>
                <h3 className="font-bold text-[#0a1f0f] text-sm">{member.name}</h3>
                <p className="text-[#0a1f0f]/45 text-xs mt-1 uppercase tracking-wider">{member.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────── */}
      <section className="py-20 bg-[#d4a843] px-6 text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-black text-[#0a1f0f] mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Be Part of Our Story
        </motion.h2>
        <motion.p
          className="text-[#0a1f0f]/65 mb-8 text-base"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Join us in creating a future that works for everyone.
        </motion.p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link to="/volunteer">
            <button className="px-8 py-3 rounded-full bg-[#0a1f0f] text-white font-bold uppercase tracking-wider text-sm hover:bg-[#1a3a1f] transition-all duration-300">
              Volunteer Now
            </button>
          </Link>
          <Link to="/contact">
            <button className="px-8 py-3 rounded-full border-2 border-[#0a1f0f] text-[#0a1f0f] font-bold uppercase tracking-wider text-sm hover:bg-[#0a1f0f] hover:text-white transition-all duration-300">
              Contact Us
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
