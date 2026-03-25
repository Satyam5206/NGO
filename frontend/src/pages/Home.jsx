import React from "react";
import { motion } from "framer-motion";
import { Users, Heart, Leaf } from "lucide-react";

// Animation
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 }
  }
};

const Home = () => {
  return (
    <div className="w-full overflow-x-hidden">

      {/* 🔥 HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center text-center text-white overflow-hidden">

        {/* ✅ NEW NGO REALISTIC IMAGE */}
        <img
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644"
          alt="NGO helping children"
          className="absolute w-full h-full object-cover scale-105"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-green-900/60"></div>

        {/* Glow Effects */}
        <div className="absolute w-[400px] h-[400px] bg-green-500/20 rounded-full blur-3xl top-10 left-10"></div>
        <div className="absolute w-[300px] h-[300px] bg-emerald-400/20 rounded-full blur-3xl bottom-10 right-10"></div>

        {/* Content */}
        <div className="relative z-10 px-6">

          <motion.h1
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight"
          >
            Together We Can <br />
            <span className="bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
              Make a Difference
            </span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="max-w-xl mx-auto mb-10 text-gray-200 text-lg"
          >
            Empowering communities through education, healthcare,
            and sustainable development initiatives.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="flex justify-center gap-6 flex-wrap"
          >
            {/* Donate */}
            <button className="px-8 py-3 rounded-full font-semibold text-white
              bg-gradient-to-r from-green-400 via-emerald-500 to-green-600
              shadow-[0_0_25px_rgba(34,197,94,0.6)]
              hover:scale-105 transition-all duration-300">
              Donate Now
            </button>

            {/* Volunteer */}
            <button className="px-8 py-3 rounded-full font-semibold text-white
              border border-white/30 backdrop-blur-md
              hover:bg-white hover:text-green-700
              transition-all duration-300">
              Volunteer
            </button>
          </motion.div>

        </div>
      </section>

      {/* 🔥 MISSION */}
      <section className="py-24 px-6 bg-white text-center">
        <motion.h2
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 40 }}
          className="text-4xl font-bold mb-6"
        >
          Our Mission
        </motion.h2>

        <motion.p
          whileInView={{ opacity: 1 }}
          initial={{ opacity: 0 }}
          className="max-w-2xl mx-auto text-gray-600 text-lg"
        >
          We aim to uplift underprivileged communities by providing access
          to education, healthcare, and skill development opportunities.
        </motion.p>
      </section>

      {/* 🔥 IMPACT */}
      <section className="py-24 bg-gradient-to-r from-green-600 to-emerald-700 text-white text-center">
        <div className="grid md:grid-cols-3 gap-10">

          {[
            { num: "5000+", text: "Lives Impacted" },
            { num: "200+", text: "Health Camps" },
            { num: "1000+", text: "Volunteers" }
          ].map((item, i) => (

            <motion.div
              key={i}
              whileInView={{ scale: 1 }}
              initial={{ scale: 0.7 }}
              transition={{ duration: 0.5 }}
              className="p-6"
            >
              <h3 className="text-5xl font-extrabold mb-2">{item.num}</h3>
              <p className="text-lg opacity-90">{item.text}</p>
            </motion.div>

          ))}

        </div>
      </section>

      {/* 🔥 PROGRAMS */}
      <section className="py-24 px-6 bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-14">
          Our Programs
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {[
            {
              icon: <Users size={40} />,
              title: "Women Empowerment",
              desc: "Supporting women through skill development, education, and financial independence."
            },
            {
              icon: <Heart size={40} />,
              title: "Education for All",
              desc: "Providing quality education and learning resources to underprivileged children."
            },
            {
              icon: <Leaf size={40} />,
              title: "Environmental Protection",
              desc: "Promoting sustainability through tree plantation and awareness campaigns."
            }
          ].map((item, i) => (

            <motion.div
              key={i}
              whileHover={{ scale: 1.08 }}
              className="bg-white p-10 rounded-3xl shadow-lg text-center
              hover:shadow-[0_0_30px_rgba(34,197,94,0.4)]
              transition-all duration-300"
            >
              <div className="mb-5 flex justify-center text-green-600">
                {item.icon}
              </div>

              <h3 className="text-2xl font-semibold">
                {item.title}
              </h3>

              <p className="text-gray-600 mt-3">
                {item.desc}
              </p>
            </motion.div>

          ))}

        </div>
      </section>

      {/* 🔥 CTA */}
      <section className="py-24 text-center bg-white">
        <h2 className="text-4xl font-bold mb-4">
          Join Us in Our Mission
        </h2>

        <p className="text-gray-600 mb-8 text-lg">
          Together, we can create a better future.
        </p>

        <button className="px-10 py-3 rounded-full font-semibold text-white
          bg-gradient-to-r from-green-400 to-emerald-600
          shadow-lg hover:scale-105 transition-all duration-300">
          Get Involved
        </button>
      </section>

      {/* 🔥 FOOTER */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-6 text-center">
        <h3 className="text-white text-2xl font-bold mb-4">
          MPSB Foundation
        </h3>

        <p className="mb-4">
          Building a better society through education and empowerment.
        </p>

        <p className="text-sm opacity-70">
          © 2026 All Rights Reserved
        </p>
      </footer>

    </div>
  );
};

export default Home;