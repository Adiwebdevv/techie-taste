import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const galleryItems = [
  { emoji: "🍗", label: "Tandoori Chicken", gradient: "from-orange-900 via-red-900 to-rose-950", span: "lg:col-span-2 lg:row-span-2" },
  { emoji: "🥟", label: "Steamed Momos", gradient: "from-green-900 via-emerald-900 to-teal-950", span: "" },
  { emoji: "🍛", label: "Dal Makhani", gradient: "from-stone-900 via-amber-950 to-neutral-950", span: "" },
  { emoji: "🫕", label: "Kadhai Paneer", gradient: "from-yellow-900 via-orange-900 to-amber-950", span: "" },
  { emoji: "🍢", label: "Chicken Tikka", gradient: "from-red-900 via-orange-900 to-rose-950", span: "" },
  { emoji: "🍜", label: "Veg Noodles", gradient: "from-teal-900 via-cyan-900 to-sky-950", span: "" },
  { emoji: "🧆", label: "Malai Chaap", gradient: "from-amber-900 via-yellow-900 to-orange-950", span: "" },
];

/**
 * Gallery section with responsive mosaic layout using gradient placeholder cards.
 */
export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="section-wrapper relative"
      ref={ref}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="ornament-rule mb-5">
            <span className="font-accent italic text-saffron-400 text-sm tracking-widest uppercase">
              Visual Feast
            </span>
          </div>
          <h2
            id="gallery-heading"
            className="font-display font-bold text-4xl md:text-5xl text-cream-100 mb-4"
          >
            A Feast for{" "}
            <span className="text-gold-shimmer" style={{ backgroundSize: "200% auto" }}>
              the Eyes
            </span>
          </h2>
          <p className="font-body text-cream-200/50 max-w-lg mx-auto">
            Every dish is a canvas. Here's a glimpse of the Techie Taste experience.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[160px] md:auto-rows-[180px]">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative rounded-2xl overflow-hidden bg-gradient-to-br ${item.gradient} border border-white/5 group cursor-default ${item.span}`}
              aria-label={item.label}
            >
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" aria-hidden="true" />

              {/* Shimmer effect on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%)",
                }}
                aria-hidden="true"
              />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3">
                <motion.span
                  className="drop-shadow-xl select-none"
                  style={{ fontSize: item.span ? "4.5rem" : "3rem" }}
                  whileHover={{ scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  aria-hidden="true"
                >
                  {item.emoji}
                </motion.span>
                <span className="font-body text-xs font-medium text-cream-200/70 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0 transition-transform">
                  {item.label}
                </span>
              </div>

              {/* Corner glow */}
              <div
                className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full opacity-30 blur-xl group-hover:opacity-50 transition-opacity"
                style={{ background: "rgba(240,125,0,0.5)" }}
                aria-hidden="true"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
