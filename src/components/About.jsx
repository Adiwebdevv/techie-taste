import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GiSpoon } from "react-icons/gi";
import { MdAccessTime } from "react-icons/md";
import { FaRupeeSign } from "react-icons/fa";

const highlights = [
  {
    icon: "🌿",
    title: "100% Fresh Ingredients",
    body: "Every dish is prepared fresh daily using quality ingredients sourced locally.",
  },
  {
    icon: "⚡",
    title: "Quick Service",
    body: "Whether dining in or ordering out, we respect your time every single visit.",
  },
  {
    icon: "💰",
    title: "Pocket-Friendly Prices",
    body: "Flavours you love at ₹400–600 per person — excellent value, every time.",
  },
  {
    icon: "🪑",
    title: "Cozy Ambience",
    body: "A warm, family-friendly space thoughtfully designed for relaxed dining.",
  },
];

/**
 * About section describing the restaurant's values and identity.
 */
export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-wrapper relative"
      ref={ref}
    >
      {/* Subtle side gradient */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 h-full w-1/3 opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at left, #f07d00 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="ornament-rule mb-5">
            <span className="font-accent italic text-saffron-400 text-sm tracking-widest uppercase">
              Our Story
            </span>
          </div>
          <h2
            id="about-heading"
            className="font-display font-bold text-4xl md:text-5xl text-cream-100 mb-6"
          >
            Crafted with Passion,{" "}
            <span className="text-gold-shimmer" style={{ backgroundSize: "200% auto" }}>
              Served with Heart
            </span>
          </h2>
          <p className="font-body text-lg text-cream-200/60 max-w-2xl mx-auto leading-relaxed">
            Nestled in the heart of Greater Noida, Techie Taste is where age-old
            North Indian recipes meet modern culinary care. We bring the soul of
            authentic dhabas to a clean, comfortable setting — because great food
            should never be a compromise.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left — visual block */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            {/* Decorative plate graphic */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-charcoal-900 to-charcoal-950 border border-white/5 shadow-2xl">
              {/* Inner glow */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at 40% 60%, rgba(240,125,0,0.15) 0%, transparent 70%)",
                }}
                aria-hidden="true"
              />
              {/* Giant emoji as visual anchor */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <span className="text-8xl md:text-9xl" aria-hidden="true">
                  🍛
                </span>
                <span className="font-accent italic text-2xl text-cream-200/40">
                  Pure Comfort Food
                </span>
              </div>
              {/* Corner badges */}
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-saffron-500/15 border border-saffron-500/20 flex items-center gap-1.5">
                <MdAccessTime size={12} className="text-saffron-400" aria-hidden="true" />
                <span className="text-xs font-body text-saffron-300">Open till 12 AM</span>
              </div>
              <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-cream-400/10 border border-cream-400/15 flex items-center gap-1.5">
                <FaRupeeSign size={11} className="text-cream-400" aria-hidden="true" />
                <span className="text-xs font-body text-cream-300">400–600 per person</span>
              </div>
            </div>

            {/* Floating stat card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 px-5 py-4 rounded-2xl bg-charcoal-900/95 border border-saffron-500/20 backdrop-blur shadow-xl shadow-black/40"
              aria-label="5 star Google rating"
            >
              <div className="flex items-center gap-3">
                <GiSpoon size={22} className="text-saffron-400" aria-hidden="true" />
                <div>
                  <div className="font-display font-bold text-2xl text-cream-100 leading-none">
                    5.0 ★
                  </div>
                  <div className="text-xs text-cream-200/50 font-body mt-0.5">
                    Google Rating
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — highlight cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="premium-card p-5 group"
              >
                <span className="text-3xl mb-3 block" aria-hidden="true">
                  {h.icon}
                </span>
                <h3 className="font-display font-semibold text-base text-cream-100 mb-1.5 group-hover:text-saffron-300 transition-colors">
                  {h.title}
                </h3>
                <p className="font-body text-sm text-cream-200/50 leading-relaxed">
                  {h.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
