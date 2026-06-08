import React from "react";
import { motion } from "framer-motion";
import { FaPhone, FaStar, FaDirections } from "react-icons/fa";
import { MdMenuBook, MdDeliveryDining, MdTableRestaurant, MdLocalShipping } from "react-icons/md";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut", delay },
  }),
};

/**
 * Hero section with premium animated background, rating badge, and CTA buttons.
 */
export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Welcome to Techie Taste"
      className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay"
    >
      {/* Multi-layer background */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, #0a0705 0%, #1c0d03 35%, #2a1408 60%, #0f0804 100%)",
        }}
      />

      {/* Decorative mesh blobs */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #f07d00 0%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
        style={{ background: "radial-gradient(circle, #e82a10 0%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-10 blur-3xl"
        style={{ background: "radial-gradient(circle, #ddb42c 0%, transparent 60%)" }}
      />

      {/* Decorative ring */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-saffron-500/5"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-saffron-500/5"
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 text-center pt-28 pb-16">
        {/* Rating badge */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="inline-flex items-center gap-2.5 mb-8 px-5 py-2 rounded-full border border-cream-400/20 bg-cream-400/5 backdrop-blur-sm"
          aria-label="5 star rating on Google with 45 reviews"
        >
          <span className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} size={11} className="text-cream-400" aria-hidden="true" />
            ))}
          </span>
          <span className="font-body text-sm text-cream-300 font-medium">
            5.0 on Google
          </span>
          <span className="w-1 h-1 rounded-full bg-cream-400/30" aria-hidden="true" />
          <span className="font-body text-xs text-cream-300/60">45 Reviews</span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.15}
          className="font-display font-bold leading-[1.05] mb-6 text-balance"
        >
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-cream-100">
            Techie
          </span>
          <span
            className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-gold-shimmer"
            style={{ backgroundSize: "200% auto" }}
          >
            Taste
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.3}
          className="font-accent italic text-xl sm:text-2xl md:text-3xl text-cream-200/70 mb-4 tracking-wide"
        >
          "Authentic North Indian Taste, Served Fresh"
        </motion.p>

        {/* Cuisine chips */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.4}
          className="flex flex-wrap justify-center gap-2 mb-10"
          aria-label="Cuisines offered"
        >
          {["North Indian", "Chinese", "Mughlai", "Biryani", "Momos"].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-body font-medium text-saffron-300 border border-saffron-500/20 rounded-full bg-saffron-500/5"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.5}
          className="flex flex-col sm:flex-row gap-3 justify-center mb-12"
        >
          <a
            href="tel:07428554234"
            className="btn-primary text-sm"
            aria-label="Call Techie Taste restaurant"
          >
            <FaPhone size={13} aria-hidden="true" />
            Call Now
          </a>
          <a
            href="https://maps.google.com/?q=Techie+Taste+Greater+Noida+Amrapali+Dream+Valley"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-sm"
            aria-label="Get directions to Techie Taste on Google Maps"
          >
            <FaDirections size={15} aria-hidden="true" />
            Get Directions
          </a>
          <a
            href="#menu"
            className="btn-ghost text-sm"
            aria-label="View our menu"
          >
            <MdMenuBook size={16} aria-hidden="true" />
            View Menu
          </a>
        </motion.div>

        {/* Service pills */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.6}
          className="flex flex-wrap justify-center gap-4 md:gap-8"
          aria-label="Service options available"
        >
          {[
            { icon: MdTableRestaurant, label: "Dine-in" },
            { icon: MdLocalShipping, label: "Kerbside Pickup" },
            { icon: MdDeliveryDining, label: "No-contact Delivery" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 text-cream-200/50 text-sm font-body"
            >
              <Icon size={16} className="text-saffron-400" aria-hidden="true" />
              <span>{label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-cream-200/30 text-xs font-body tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-saffron-500/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
