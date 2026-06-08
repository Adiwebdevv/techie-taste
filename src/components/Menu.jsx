import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { menuItems } from "../data/menuData";

const filters = ["All", "Veg", "Non-Veg"];

/**
 * Popular menu section with filterable cards and hover animations.
 */
export default function Menu() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = menuItems.filter((item) => {
    if (activeFilter === "Veg") return item.veg;
    if (activeFilter === "Non-Veg") return !item.veg;
    return true;
  });

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="section-wrapper"
      ref={ref}
      style={{ background: "linear-gradient(180deg, transparent 0%, rgba(26,14,3,0.5) 50%, transparent 100%)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="ornament-rule mb-5">
            <span className="font-accent italic text-saffron-400 text-sm tracking-widest uppercase">
              Popular Dishes
            </span>
          </div>
          <h2
            id="menu-heading"
            className="font-display font-bold text-4xl md:text-5xl text-cream-100 mb-4"
          >
            Our{" "}
            <span className="text-gold-shimmer" style={{ backgroundSize: "200% auto" }}>
              Signature
            </span>{" "}
            Items
          </h2>
          <p className="font-body text-cream-200/50 max-w-xl mx-auto text-base leading-relaxed">
            Handpicked favourites that keep guests coming back — crafted fresh,
            served generously.
          </p>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex justify-center gap-3 mb-10"
          role="group"
          aria-label="Filter menu by dietary preference"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              aria-pressed={activeFilter === f}
              className={`px-5 py-2 rounded-full text-sm font-body font-medium transition-all duration-200 ${
                activeFilter === f
                  ? "bg-saffron-500 text-charcoal-950 shadow-lg shadow-saffron-500/30"
                  : "border border-white/10 text-cream-200/60 hover:border-saffron-500/30 hover:text-cream-100"
              }`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Cards grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {filtered.map((item, i) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="premium-card group cursor-default"
              aria-label={`${item.name} — ${item.tag}`}
            >
              {/* Card visual header */}
              <div
                className={`relative h-36 bg-gradient-to-br ${item.gradient} flex items-center justify-center overflow-hidden`}
              >
                {/* Glow behind emoji */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(ellipse at center, ${item.accent}25 0%, transparent 70%)`,
                  }}
                  aria-hidden="true"
                />
                <motion.span
                  className="text-6xl drop-shadow-lg select-none"
                  whileHover={{ scale: 1.15, rotate: [-3, 3, -2, 0] }}
                  transition={{ type: "spring", stiffness: 300 }}
                  aria-hidden="true"
                >
                  {item.emoji}
                </motion.span>

                {/* Veg / Non-veg indicator */}
                <div
                  className="absolute top-3 right-3 w-5 h-5 border-2 rounded-sm flex items-center justify-center"
                  style={{
                    borderColor: item.veg ? "#22c55e" : "#ef4444",
                  }}
                  aria-label={item.veg ? "Vegetarian" : "Non-vegetarian"}
                  title={item.veg ? "Vegetarian" : "Non-vegetarian"}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: item.veg ? "#22c55e" : "#ef4444" }}
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Card body */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-display font-semibold text-base text-cream-100 leading-snug group-hover:text-saffron-300 transition-colors">
                    {item.name}
                  </h3>
                  <span
                    className="font-body font-semibold text-sm ml-2 mt-0.5 whitespace-nowrap"
                    style={{ color: item.accent }}
                    aria-label={`Price: ${item.price}`}
                  >
                    {item.price}
                  </span>
                </div>
                <span className="inline-block text-xs font-body text-cream-200/40 border border-white/8 rounded-full px-2.5 py-0.5 mb-3">
                  {item.tag}
                </span>
                <p className="font-body text-sm text-cream-200/50 leading-relaxed line-clamp-3">
                  {item.description}
                </p>
              </div>

              {/* Bottom accent line */}
              <div
                className="h-0.5 w-0 group-hover:w-full transition-all duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)` }}
                aria-hidden="true"
              />
            </motion.article>
          ))}
        </motion.div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-8 text-xs font-body text-cream-200/30"
        >
          Prices are indicative. Full menu available at the restaurant.
        </motion.p>
      </div>
    </section>
  );
}
