import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaStar, FaLeaf, FaBolt } from "react-icons/fa";
import { MdDeliveryDining, MdPriceCheck, MdFamilyRestroom } from "react-icons/md";

const reasons = [
  {
    icon: FaStar,
    label: "5.0 Google Rating",
    body: "45 happy guests and counting. Our food speaks through every review.",
    color: "#ddb42c",
    bg: "from-yellow-900/40 to-amber-950/60",
  },
  {
    icon: FaLeaf,
    label: "Fresh & Tasty Food",
    body: "Prepared daily with farm-fresh ingredients. No shortcuts, no compromises.",
    color: "#6bcb77",
    bg: "from-green-900/40 to-emerald-950/60",
  },
  {
    icon: FaBolt,
    label: "Quick Service",
    body: "Your order is our priority. Expect hot food at your table without the wait.",
    color: "#f07d00",
    bg: "from-orange-900/40 to-orange-950/60",
  },
  {
    icon: MdDeliveryDining,
    label: "Dine-in & Delivery",
    body: "Enjoy us in-house or get restaurant-quality food delivered to your door.",
    color: "#4ecdc4",
    bg: "from-teal-900/40 to-cyan-950/60",
  },
  {
    icon: MdPriceCheck,
    label: "Affordable Pricing",
    body: "Premium flavours at ₹400–600 per person. Great food shouldn't cost the moon.",
    color: "#c9a96e",
    bg: "from-stone-900/40 to-neutral-950/60",
  },
  {
    icon: MdFamilyRestroom,
    label: "Family Friendly",
    body: "A warm, spacious ambience that's perfect for families, friends & celebrations.",
    color: "#ff8fab",
    bg: "from-pink-900/40 to-rose-950/60",
  },
];

/**
 * "Why Choose Us" section with animated feature cards.
 */
export default function WhyUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="why-us"
      aria-labelledby="whyus-heading"
      className="section-wrapper relative"
      ref={ref}
    >
      {/* Right glow */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-2/3 opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at right, #ddb42c 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="ornament-rule mb-5">
            <span className="font-accent italic text-saffron-400 text-sm tracking-widest uppercase">
              Why Guests Love Us
            </span>
          </div>
          <h2
            id="whyus-heading"
            className="font-display font-bold text-4xl md:text-5xl text-cream-100 mb-4"
          >
            Six Reasons to{" "}
            <span className="text-gold-shimmer" style={{ backgroundSize: "200% auto" }}>
              Choose Techie Taste
            </span>
          </h2>
          <p className="font-body text-cream-200/50 max-w-xl mx-auto">
            We go beyond just serving food — we craft experiences.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={r.label}
                initial={{ opacity: 0, y: 35 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="premium-card p-6 group"
              >
                {/* Icon box */}
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${r.bg} flex items-center justify-center mb-4 border border-white/5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon size={20} style={{ color: r.color }} aria-hidden="true" />
                </div>

                <h3 className="font-display font-semibold text-lg text-cream-100 mb-2 group-hover:text-saffron-300 transition-colors">
                  {r.label}
                </h3>
                <p className="font-body text-sm text-cream-200/50 leading-relaxed">
                  {r.body}
                </p>

                {/* Bottom accent */}
                <div
                  className="mt-4 h-px w-0 group-hover:w-full transition-all duration-500"
                  style={{
                    background: `linear-gradient(90deg, ${r.color}80, transparent)`,
                  }}
                  aria-hidden="true"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
