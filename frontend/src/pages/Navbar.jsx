import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Programs", path: "/programs" },
    { name: "Contact", path: "/contact" },
  ];

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`w-full fixed top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-lg shadow-md border-b border-gray-200"
          : "bg-transparent"
      }`}
    >
      <div className="flex justify-between items-center px-6 md:px-12 py-4">

        {/* 🔥 Animated Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <motion.h1 className="text-2xl md:text-3xl font-extrabold tracking-wide">
            {"MPSB".split("").map((letter, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{
                  scale: 1.2,
                  color: "#22c55e",
                }}
                className={`inline-block transition ${
                  scrolled ? "text-gray-800" : "text-white"
                } hover:drop-shadow-[0_0_12px_rgba(34,197,94,0.9)]`}
              >
                {letter}
              </motion.span>
            ))}
          </motion.h1>

          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className={`text-lg md:text-xl font-medium italic ${
              scrolled
                ? "bg-gradient-to-r from-green-500 to-emerald-700 bg-clip-text text-transparent"
                : "text-white"
            }`}
          >
            Foundation
          </motion.span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-10 font-medium">
          {navLinks.map((link, index) => (
            <NavLink
              key={index}
              to={link.path}
              className={({ isActive }) =>
                `relative group ${
                  isActive
                    ? "text-green-500"
                    : scrolled
                    ? "text-gray-700 hover:text-green-600"
                    : "text-white hover:text-green-300"
                }`
              }
            >
              {link.name}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-500 transition-all duration-300 group-hover:w-full"></span>
            </NavLink>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div whileHover={{ scale: 1.05 }}>
          <Link to="/contact">
            <button
              className={`hidden md:block px-6 py-2 rounded-full font-medium transition duration-300 ${
                scrolled
                  ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg"
                  : "border border-white text-white hover:bg-white hover:text-green-600"
              }`}
            >
              Join Us
            </button>
          </Link>
        </motion.div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            {open ? (
              <X size={28} className={scrolled ? "text-black" : "text-white"} />
            ) : (
              <Menu size={28} className={scrolled ? "text-black" : "text-white"} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden flex flex-col items-center gap-6 py-6 bg-white/90 backdrop-blur-lg shadow-md"
        >
          {navLinks.map((link, index) => (
            <NavLink
              key={index}
              to={link.path}
              onClick={() => setOpen(false)}
              className="text-lg font-medium text-gray-700 hover:text-green-600 transition"
            >
              {link.name}
            </NavLink>
          ))}

          <Link to="/contact" onClick={() => setOpen(false)}>
            <button className="bg-green-600 text-white px-6 py-2 rounded-full shadow-md hover:bg-green-700 transition">
              Join Us
            </button>
          </Link>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;