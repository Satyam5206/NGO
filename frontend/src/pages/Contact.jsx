import React from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Send } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" } },
};

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        { from_name: data.name, from_email: data.email, message: data.message },
        "YOUR_PUBLIC_KEY"
      );
      alert("✅ Message sent successfully!");
      reset();
    } catch (error) {
      alert("❌ Failed to send message");
      console.error(error);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#f8f6f1] font-sans overflow-x-hidden">

      {/* ── HERO ────────────────────────────────── */}
      <section className="relative h-[50vh] flex items-center justify-center text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1920&q=80"
          alt="Contact MPSB Foundation"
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
            Reach Out
          </motion.p>
          <motion.h1
            className="text-5xl md:text-6xl font-black mb-3 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Get In <span className="text-[#d4a843]">Touch</span>
          </motion.h1>
          <motion.p
            className="text-white/60 text-base max-w-md mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            Have questions or want to collaborate? We'd love to hear from you.
          </motion.p>
        </div>
      </section>

      {/* ── MAIN ────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-12 items-start">

          {/* Info panel */}
          <motion.div
            className="lg:col-span-2"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.3em] mb-3">Contact Info</p>
            <h2 className="text-2xl md:text-3xl font-black text-[#0a1f0f] mb-6 leading-tight">
              Let's Build Something <br />Meaningful Together
            </h2>
            <p className="text-[#0a1f0f]/55 text-sm leading-relaxed mb-10">
              Whether you're looking to volunteer, partner with us, or simply learn more about our work — we're here and happy to connect.
            </p>

            <div className="flex flex-col gap-6">
              {[
                { icon: <MapPin size={18} />, label: "Address", value: "Lucknow, Uttar Pradesh, India" },
                { icon: <Mail size={18} />, label: "Email", value: "contact@mpsbfoundation.org" },
                { icon: <Phone size={18} />, label: "Phone", value: "+91 98765 43210" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0a1f0f] flex items-center justify-center text-[#d4a843] shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[#0a1f0f]/40 text-xs uppercase tracking-wider font-bold mb-0.5">{item.label}</p>
                    <p className="text-[#0a1f0f] text-sm font-semibold">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* decorative divider */}
            <div className="mt-12 h-px bg-gradient-to-r from-[#d4a843]/40 via-[#d4a843] to-[#d4a843]/40" />
            <p className="mt-6 text-[#0a1f0f]/35 text-xs leading-relaxed">
              We typically respond within 24–48 hours. For urgent matters, please call directly.
            </p>
          </motion.div>

          {/* Form panel */}
          <motion.div
            className="lg:col-span-3"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="bg-white rounded-3xl p-8 md:p-12 border border-[#0a1f0f]/8 shadow-xl">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-7">

                {/* Name & Email row */}
                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    { name: "name", type: "text", label: "Full Name" },
                    { name: "email", type: "email", label: "Email Address" },
                  ].map((field) => (
                    <div key={field.name} className="relative group">
                      <input
                        type={field.type}
                        {...register(field.name, { required: `${field.label} is required` })}
                        placeholder=" "
                        className="peer w-full px-4 pt-6 pb-2 text-sm text-[#0a1f0f] bg-[#f8f6f1] rounded-xl border border-[#0a1f0f]/10 focus:outline-none focus:border-[#d4a843] focus:ring-2 focus:ring-[#d4a843]/20 transition-all duration-300"
                      />
                      <label className="absolute left-4 top-2 text-[10px] font-bold uppercase tracking-wider text-[#0a1f0f]/40 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[10px] peer-focus:font-bold peer-focus:tracking-wider peer-focus:text-[#d4a843] transition-all duration-300">
                        {field.label}
                      </label>
                      {errors[field.name] && (
                        <p className="text-red-500 text-xs mt-1.5">{errors[field.name].message}</p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Message */}
                <div className="relative">
                  <textarea
                    rows="6"
                    {...register("message", { required: "Message is required" })}
                    placeholder=" "
                    className="peer w-full px-4 pt-6 pb-2 text-sm text-[#0a1f0f] bg-[#f8f6f1] rounded-xl border border-[#0a1f0f]/10 focus:outline-none focus:border-[#d4a843] focus:ring-2 focus:ring-[#d4a843]/20 transition-all duration-300 resize-none"
                  />
                  <label className="absolute left-4 top-2 text-[10px] font-bold uppercase tracking-wider text-[#0a1f0f]/40 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[10px] peer-focus:font-bold peer-focus:tracking-wider peer-focus:text-[#d4a843] transition-all duration-300">
                    Your Message
                  </label>
                  {errors.message && (
                    <p className="text-red-500 text-xs mt-1.5">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-xl bg-[#0a1f0f] text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 hover:bg-[#1a3a1f] transition-all duration-300 shadow-lg disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── BOTTOM STRIP ────────────────────────── */}
      <section className="py-12 bg-[#0a1f0f] px-6 text-center">
        <p className="text-white/40 text-sm">
          MPSB Social and Educational Foundation &mdash; Lucknow, Uttar Pradesh, India
        </p>
        <div className="mt-2 h-px max-w-xs mx-auto bg-gradient-to-r from-transparent via-[#d4a843]/50 to-transparent" />
      </section>
    </div>
  );
};

export default Contact;
