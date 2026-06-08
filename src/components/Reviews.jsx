import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import { SiGoogle } from "react-icons/si";
import { reviews } from "../data/reviewsData";

/**
 * Customer reviews section with staggered card animation.
 */
export default function Reviews() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="section-wrapper relative"
      ref={ref}
      style={{
        background:
          "linear-gradient(180deg, transparent 0%, rgba(26,14,3,0.4) 50%, transparent 100%)",
      }}
    >
      {/* Center ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div
          className="w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ background: "radial-gradient(circle, #ddb42c 0%, transparent 70%)" }}
        />
      </div>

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
              Guest Reviews
            </span>
          </div>
          <h2
            id="reviews-heading"
            className="font-display font-bold text-4xl md:text-5xl text-cream-100 mb-4"
          >
            What Our{" "}
            <span className="text-gold-shimmer" style={{ backgroundSize: "200% auto" }}>
              Guests Say
            </span>
          </h2>

          {/* Aggregate rating display */}
          <div className="inline-flex items-center gap-3 mt-4 px-6 py-3 rounded-full border border-cream-400/15 bg-cream-400/5">
            <SiGoogle size={18} className="text-cream-300/80" aria-hidden="true" />
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} size={14} className="text-cream-400" aria-hidden="true" />
              ))}
            </div>
            <span className="font-display font-bold text-xl text-cream-100">5.0</span>
            <span className="font-body text-sm text-cream-200/50">
              · 45 Google Reviews
            </span>
          </div>
        </motion.div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 35 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="premium-card p-6 flex flex-col"
              aria-label={`Review by ${review.name}`}
            >
              {/* Quote icon */}
              <FaQuoteLeft
                size={20}
                className="text-saffron-500/30 mb-4"
                aria-hidden="true"
              />

              {/* Review text */}
              <p className="font-body text-sm text-cream-200/70 leading-relaxed flex-1 italic mb-5">
                "{review.text}"
              </p>

              {/* Stars */}
              <div className="flex gap-1 mb-4" aria-label="5 out of 5 stars">
                {[...Array(review.rating)].map((_, j) => (
                  <FaStar key={j} size={11} className="text-cream-400" aria-hidden="true" />
                ))}
              </div>

              {/* Reviewer info */}
              <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                <div
                  className={`w-9 h-9 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-xs font-body font-bold text-white shadow-lg`}
                  aria-hidden="true"
                >
                  {review.initials}
                </div>
                <div>
                  <p className="font-body font-medium text-sm text-cream-100">
                    {review.name}
                  </p>
                  <p className="font-body text-xs text-cream-200/40">{review.date}</p>
                </div>
                <SiGoogle
                  size={13}
                  className="ml-auto text-cream-200/30"
                  aria-label="Google review"
                />
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA to Google reviews */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="text-center mt-10"
        >
          <a
            href="https://www.google.com/search?q=Techie+Taste+Greater+Noida+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-sm"
            aria-label="Read all reviews on Google"
          >
            <SiGoogle size={14} aria-hidden="true" />
            Read All Reviews on Google
          </a>
        </motion.div>
      </div>
    </section>
  );
}
