import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaMapMarkerAlt, FaPhone, FaShareAlt } from "react-icons/fa";
import { MdAccessTime, MdTableRestaurant, MdDeliveryDining, MdLocalShipping } from "react-icons/md";

const MAPS_URL =
  "https://maps.google.com/?q=Shop+No+4+5+Choudhary+Jagmal+Singh+Market+Choti+Milak+Amrapali+Dream+Valley+Greater+Noida";
const EMBED_ADDRESS = "Amrapali+Dream+Valley+Greater+Noida+Uttar+Pradesh";

/**
 * Location section with address, map embed, and action buttons.
 */
export default function Location() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Techie Taste – North Indian Restaurant",
          text: "Check out Techie Taste in Greater Noida!",
          url: MAPS_URL,
        });
      } catch {
        // User cancelled
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard?.writeText(MAPS_URL);
      alert("Location link copied to clipboard!");
    }
  };

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="section-wrapper relative"
      ref={ref}
      style={{
        background:
          "linear-gradient(180deg, transparent 0%, rgba(26,14,3,0.4) 50%, transparent 100%)",
      }}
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
              Find Us
            </span>
          </div>
          <h2
            id="location-heading"
            className="font-display font-bold text-4xl md:text-5xl text-cream-100 mb-4"
          >
            Visit Us in{" "}
            <span className="text-gold-shimmer" style={{ backgroundSize: "200% auto" }}>
              Greater Noida
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-6"
          >
            {/* Address card */}
            <div className="premium-card p-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-ember-500/10 flex items-center justify-center flex-shrink-0 border border-ember-500/20">
                  <FaMapMarkerAlt size={16} className="text-ember-400" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-cream-100 mb-1.5">
                    Our Address
                  </h3>
                  <address className="font-body text-sm text-cream-200/60 not-italic leading-relaxed">
                    Shop No. 4 &amp; 5, Choudhary Jagmal Singh Market,
                    <br />
                    Choti Milak, near Cherry County,
                    <br />
                    behind Green Arch, Amrapali Dream Valley,
                    <br />
                    Greater Noida, Uttar Pradesh 201318
                  </address>
                </div>
              </div>
            </div>

            {/* Hours card */}
            <div className="premium-card p-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-saffron-500/10 flex items-center justify-center flex-shrink-0 border border-saffron-500/20">
                  <MdAccessTime size={18} className="text-saffron-400" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-cream-100 mb-1.5">
                    Opening Hours
                  </h3>
                  <p className="font-body text-sm text-cream-200/60">
                    Open Daily
                  </p>
                  <p className="font-body text-sm font-medium text-saffron-300 mt-1">
                    Until 12:00 AM (Midnight)
                  </p>
                </div>
              </div>
            </div>

            {/* Services card */}
            <div className="premium-card p-6">
              <h3 className="font-display font-semibold text-cream-100 mb-4">
                Available Services
              </h3>
              <div className="flex flex-col gap-3">
                {[
                  { icon: MdTableRestaurant, label: "Dine-in", desc: "Cozy indoor seating" },
                  { icon: MdLocalShipping, label: "Kerbside Pickup", desc: "Quick & convenient" },
                  { icon: MdDeliveryDining, label: "No-contact Delivery", desc: "Safe doorstep delivery" },
                ].map(({ icon: Icon, label, desc }) => (
                  <div key={label} className="flex items-center gap-3">
                    <Icon size={18} className="text-saffron-400 flex-shrink-0" aria-hidden="true" />
                    <div>
                      <span className="font-body text-sm font-medium text-cream-200">
                        {label}
                      </span>
                      <span className="font-body text-xs text-cream-200/40 ml-2">
                        {desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex-1 justify-center text-sm"
                aria-label="Get directions to Techie Taste on Google Maps"
              >
                <FaMapMarkerAlt size={14} aria-hidden="true" />
                Get Directions
              </a>
              <a
                href="tel:07428554234"
                className="btn-ghost flex-1 justify-center text-sm"
                aria-label="Call Techie Taste"
              >
                <FaPhone size={13} aria-hidden="true" />
                Call Restaurant
              </a>
              <button
                onClick={handleShare}
                className="btn-ghost px-4 justify-center text-sm"
                aria-label="Share restaurant location"
              >
                <FaShareAlt size={13} aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Right — map embed */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="rounded-2xl overflow-hidden border border-white/5 shadow-2xl shadow-black/40 aspect-[4/3] md:aspect-auto md:h-[460px]"
          >
            <iframe
              title="Techie Taste location on Google Maps"
              src={`https://www.google.com/maps?q=${EMBED_ADDRESS}&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(185deg) saturate(0.6) brightness(0.75)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
