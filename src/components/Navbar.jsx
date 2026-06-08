import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiRestaurant2Line } from "react-icons/ri";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FaPhone } from "react-icons/fa";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Why Us", href: "#why-us" },
  { label: "Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

/**
 * Sticky navbar with scroll-aware background and mobile drawer.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer when clicking a link
  const handleLinkClick = () => setMobileOpen(false);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-charcoal-950/95 backdrop-blur-xl border-b border-saffron-500/10 shadow-lg shadow-black/40"
            : "bg-transparent"
        }`}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-18 flex items-center justify-between">
          {/* Brand */}
          <a
            href="#"
            aria-label="Techie Taste – Home"
            className="flex items-center gap-2.5 group"
          >
            <span className="w-9 h-9 rounded-full bg-gradient-to-br from-saffron-400 to-ember-500 flex items-center justify-center text-charcoal-950 shadow-lg group-hover:shadow-saffron-500/40 transition-shadow">
              <RiRestaurant2Line size={18} aria-hidden="true" />
            </span>
            <span className="font-display font-bold text-xl tracking-tight">
              <span className="text-gold-shimmer">Techie</span>
              <span className="text-cream-100"> Taste</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-sm text-cream-200/70 hover:text-saffron-400 transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-saffron-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:07428554234"
              className="btn-primary text-xs px-5 py-2.5"
              aria-label="Call Techie Taste now"
            >
              <FaPhone size={12} aria-hidden="true" />
              Call Now
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full border border-white/10 text-cream-100 hover:border-saffron-500/40 transition-colors"
          >
            {mobileOpen ? <HiX size={20} /> : <HiMenuAlt3 size={20} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-y-0 right-0 z-40 w-72 bg-charcoal-900/98 backdrop-blur-2xl border-l border-white/5 flex flex-col pt-24 pb-10 px-8"
            role="dialog"
            aria-label="Mobile navigation"
          >
            <nav className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.1 }}
                  className="font-display text-lg text-cream-200/80 hover:text-saffron-400 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="mt-auto">
              <a
                href="tel:07428554234"
                onClick={handleLinkClick}
                className="btn-primary w-full justify-center text-sm"
              >
                <FaPhone size={13} aria-hidden="true" />
                Call Now — 074285 54234
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-30 bg-black/60 lg:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  );
}
