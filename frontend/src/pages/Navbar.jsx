import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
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

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`w-full fixed top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0a1f0f]/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.4)] border-b border-[#d4a843]/20"
            : "bg-transparent"
        }`}
      >
        <div className="flex justify-between items-center px-6 md:px-14 py-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#d4a843] to-[#f0c96e] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
              <span className="text-[#0a1f0f] font-black text-sm tracking-tight">M</span>
            </div>
            <div className="flex flex-col leading-none">
              <motion.span
                className="text-xl font-black tracking-widest text-white"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                MPSB
              </motion.span>
              <motion.span
                className="text-[10px] tracking-[0.2em] text-[#d4a843] font-semibold uppercase"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 }}
              >
                Foundation
              </motion.span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link, i) => (
              <NavLink
                key={i}
                to={link.path}
                className={({ isActive }) =>
                  `relative text-sm font-semibold tracking-wide uppercase transition-colors duration-300 group ${
                    isActive ? "text-[#d4a843]" : "text-white/80 hover:text-white"
                  }`
                }
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-[#d4a843] transition-all duration-300 group-hover:w-full" />
              </NavLink>
            ))}
          </div>

          {/* CTA */}
          <motion.div className="hidden md:block" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link to="/volunteer">
              <button className="px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider bg-[#d4a843] text-[#0a1f0f] hover:bg-[#f0c96e] transition-all duration-300 shadow-[0_0_20px_rgba(212,168,67,0.35)]">
                Join Us
              </button>
            </Link>
          </motion.div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-white z-50"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={open ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {open ? <X size={26} /> : <Menu size={26} />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="md:hidden overflow-hidden bg-[#0a1f0f]/98 backdrop-blur-xl border-t border-[#d4a843]/20"
            >
              <div className="flex flex-col items-center gap-6 py-8 px-6">
                {navLinks.map((link, i) => (
                  <NavLink
                    key={i}
                    to={link.path}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `text-base font-semibold uppercase tracking-widest transition-colors duration-200 ${
                        isActive ? "text-[#d4a843]" : "text-white/80 hover:text-[#d4a843]"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
                <Link to="/volunteer" onClick={() => setOpen(false)}>
                  <button className="mt-2 px-8 py-3 rounded-full bg-[#d4a843] text-[#0a1f0f] font-bold text-sm uppercase tracking-wider hover:bg-[#f0c96e] transition-all duration-300">
                    Join Us
                  </button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
