import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { User, Mail, Phone, MapPin, Briefcase, MessageSquare, ChevronRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const whyVolunteer = [
  { title: "Make Real Impact", desc: "Your time directly helps underprivileged communities across Uttar Pradesh." },
  { title: "Grow Together", desc: "Gain valuable skills, experience, and a strong sense of purpose." },
  { title: "Join a Movement", desc: "Be part of a passionate network of 1,000+ changemakers." },
];

const fields = [
  { name: "name", type: "text", label: "Full Name", icon: <User size={16} />, span: 1 },
  { name: "email", type: "email", label: "Email Address", icon: <Mail size={16} />, span: 1 },
  { name: "phone", type: "text", label: "Phone Number", icon: <Phone size={16} />, span: 1 },
  { name: "city", type: "text", label: "City", icon: <MapPin size={16} />, span: 1 },
  { name: "skills", type: "text", label: "Your Skills (Optional)", icon: <Briefcase size={16} />, span: 2 },
];

const Volunteer = () => {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", city: "", skills: "", reason: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/add-volunteer", formData);
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", city: "", skills: "", reason: "" });
    } catch (error) {
      console.error(error);
      alert("❌ Error submitting form. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="w-full min-h-screen bg-[#f8f6f1] font-sans overflow-x-hidden">

      {/* ── HERO ────────────────────────────────── */}
      <section className="relative h-[60vh] flex items-center justify-center text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=80"
          alt="Volunteer with MPSB Foundation"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1f0f]/90 via-[#0a1f0f]/70 to-[#0a1f0f]/95" />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#d4a843] to-transparent opacity-60" />

        {/* floating orb */}
        <div className="absolute w-[400px] h-[400px] rounded-full bg-[#d4a843]/8 blur-[80px] -right-20 top-0 pointer-events-none" />

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <motion.p
            className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.3em] mb-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Join the Movement
          </motion.p>
          <motion.h1
            className="text-5xl md:text-7xl font-black mb-5 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Become a <br /><span className="text-[#d4a843]">Volunteer</span>
          </motion.h1>
          <motion.p
            className="text-white/65 text-lg leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            Join us and make a real, lasting difference in communities across India.
          </motion.p>
        </div>
      </section>

      {/* ── WHY VOLUNTEER ───────────────────────── */}
      <section className="py-16 px-6 bg-[#0a1f0f]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="grid md:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            {whyVolunteer.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="border border-white/10 rounded-2xl p-6 hover:border-[#d4a843]/40 transition-all duration-300"
              >
                <div className="text-[#d4a843] font-black text-3xl mb-3">0{i + 1}</div>
                <h3 className="text-white font-black text-base mb-2">{item.title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FORM ────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.3em] mb-3">Apply Now</p>
            <h2 className="text-3xl md:text-4xl font-black text-[#0a1f0f]">Volunteer Application</h2>
          </motion.div>

          {submitted ? (
            <motion.div
              className="bg-white rounded-3xl p-12 text-center border border-[#0a1f0f]/8 shadow-xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-[#d4a843] flex items-center justify-center">
                <span className="text-[#0a1f0f] font-black text-2xl">✓</span>
              </div>
              <h3 className="text-[#0a1f0f] font-black text-2xl mb-3">Application Submitted!</h3>
              <p className="text-[#0a1f0f]/55 text-sm leading-relaxed mb-8">
                Thank you for applying. Our team will review your application and reach out within 3–5 business days.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-8 py-3 rounded-full bg-[#0a1f0f] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#1a3a1f] transition-all duration-300"
              >
                Submit Another
              </button>
            </motion.div>
          ) : (
            <motion.div
              className="bg-white rounded-3xl p-8 md:p-12 border border-[#0a1f0f]/8 shadow-xl"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <form onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  {fields.map((field) => (
                    <div
                      key={field.name}
                      className={`relative ${field.span === 2 ? "sm:col-span-2" : ""}`}
                    >
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0a1f0f]/35 pointer-events-none">
                        {field.icon}
                      </div>
                      <input
                        type={field.type}
                        name={field.name}
                        placeholder={field.label}
                        value={formData[field.name]}
                        onChange={handleChange}
                        required={field.name !== "skills"}
                        className="w-full pl-10 pr-4 py-3.5 text-sm text-[#0a1f0f] bg-[#f8f6f1] rounded-xl border border-[#0a1f0f]/10 focus:outline-none focus:border-[#d4a843] focus:ring-2 focus:ring-[#d4a843]/20 placeholder:text-[#0a1f0f]/35 transition-all duration-300"
                      />
                    </div>
                  ))}

                  {/* Reason textarea */}
                  <div className="relative sm:col-span-2">
                    <div className="absolute left-4 top-4 text-[#0a1f0f]/35 pointer-events-none">
                      <MessageSquare size={16} />
                    </div>
                    <textarea
                      name="reason"
                      placeholder="Why do you want to join MPSB Foundation?"
                      value={formData.reason}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full pl-10 pr-4 py-3.5 text-sm text-[#0a1f0f] bg-[#f8f6f1] rounded-xl border border-[#0a1f0f]/10 focus:outline-none focus:border-[#d4a843] focus:ring-2 focus:ring-[#d4a843]/20 placeholder:text-[#0a1f0f]/35 transition-all duration-300 resize-none"
                    />
                  </div>
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full py-4 rounded-xl bg-[#0a1f0f] text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 hover:bg-[#1a3a1f] transition-all duration-300 shadow-lg disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Application
                      <ChevronRight size={16} />
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          )}
        </div>
      </section>

      {/* ── BOTTOM STRIP ────────────────────────── */}
      <section className="py-12 bg-[#d4a843] px-6 text-center">
        <p className="text-[#0a1f0f] font-black text-lg mb-1">Have questions about volunteering?</p>
        <p className="text-[#0a1f0f]/65 text-sm">
          Email us at{" "}
          <a href="mailto:volunteer@mpsbfoundation.org" className="font-bold underline underline-offset-2">
            volunteer@mpsbfoundation.org
          </a>
        </p>
      </section>
    </div>
  );
};

export default Volunteer;
