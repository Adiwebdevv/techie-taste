import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { MdAccessTime, MdTableRestaurant, MdDeliveryDining, MdLocalShipping } from "react-icons/md";

/**
 * Contact section with phone CTA, address, and hours.
 */
export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-wrapper relative overflow-hidden"
      ref={ref}
    >
      {/* Background accent */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(240,125,0,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Decorative border top */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(240,125,0,0.4), transparent)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="ornament-rule mb-5">
            <span className="font-accent italic text-saffron-400 text-sm tracking-widest uppercase">
              Get in Touch
            </span>
          </div>
          <h2
            id="contact-heading"
            className="font-display font-bold text-4xl md:text-5xl text-cream-100 mb-4"
          >
            Ready to{" "}
            <span className="text-gold-shimmer" style={{ backgroundSize: "200% auto" }}>
              Order?
            </span>
          </h2>
          <p className="font-body text-cream-200/50 max-w-lg mx-auto text-base leading-relaxed">
            Give us a call and we'll have your favourite dish ready — whether
            you're dining in, picking up, or getting it delivered.
          </p>
        </motion.div>

        {/* Big phone CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12"
        >
          <a
            href="tel:07428554234"
            className="inline-flex flex-col items-center gap-2 group"
            aria-label="Call Techie Taste at 074285 54234"
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mb-2 shadow-xl group-hover:scale-110 transition-transform duration-300"
              style={{
                background: "linear-gradient(135deg, #ff9d1a, #f07d00)",
                boxShadow: "0 8px 40px rgba(240,125,0,0.4)",
                animation: "pulseGlow 2.5s ease-in-out infinite",
              }}
            >
              <FaPhone size={28} className="text-charcoal-950" aria-hidden="true" />
            </div>
            <span className="font-display font-bold text-3xl md:text-4xl text-cream-100 tracking-wide group-hover:text-saffron-300 transition-colors">
              074285 54234
            </span>
            <span className="font-body text-sm text-cream-200/50">
              Tap to call now — Open till Midnight
            </span>
          </a>
        </motion.div>

        {/* Info grid */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10"
        >
          {/* Address */}
          <div className="premium-card p-5 text-left">
            <FaMapMarkerAlt size={18} className="text-ember-400 mb-3" aria-hidden="true" />
            <h3 className="font-display font-semibold text-sm text-cream-100 mb-2">
              Address
            </h3>
            <address className="font-body text-xs text-cream-200/50 not-italic leading-relaxed">
              Shop 4 &amp; 5, Choudhary Jagmal Singh Market,
              Amrapali Dream Valley, Greater Noida 201318
            </address>
          </div>

          {/* Hours */}
          <div className="premium-card p-5 text-left">
            <MdAccessTime size={20} className="text-saffron-400 mb-3" aria-hidden="true" />
            <h3 className="font-display font-semibold text-sm text-cream-100 mb-2">
              Hours
            </h3>
            <p className="font-body text-xs text-cream-200/50">
              Open Daily
            </p>
            <p className="font-body text-sm font-semibold text-saffron-300 mt-1">
              Until 12:00 AM
            </p>
          </div>

          {/* Services */}
          <div className="premium-card p-5 text-left">
            <MdTableRestaurant size={20} className="text-green-400 mb-3" aria-hidden="true" />
            <h3 className="font-display font-semibold text-sm text-cream-100 mb-2">
              Services
            </h3>
            <div className="flex flex-col gap-1.5">
              {[
                { icon: MdTableRestaurant, label: "Dine-in" },
                { icon: MdLocalShipping, label: "Kerbside Pickup" },
                { icon: MdDeliveryDining, label: "No-contact Delivery" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5 text-xs font-body text-cream-200/50">
                  <Icon size={12} className="text-saffron-400" aria-hidden="true" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Price range badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.55 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-cream-400/15 bg-cream-400/5 text-sm font-body text-cream-200/60"
          aria-label="Price range: 400 to 600 rupees per person"
        >
          <span aria-hidden="true">₹</span>
          <span>400–600 per person · Affordable &amp; Value for Money</span>
        </motion.div>
      </div>
    </section>
  );
}
