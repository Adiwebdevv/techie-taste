import React from "react";
import { RiRestaurant2Line } from "react-icons/ri";
import { FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { MdAccessTime } from "react-icons/md";
import { SiGoogle } from "react-icons/si";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Why Us", href: "#why-us" },
  { label: "Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

const MAPS_URL =
  "https://maps.google.com/?q=Shop+No+4+5+Choudhary+Jagmal+Singh+Market+Choti+Milak+Amrapali+Dream+Valley+Greater+Noida";

/**
 * Site footer with brand, quick links, contact info and copyright.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative border-t border-white/5 bg-charcoal-950"
      role="contentinfo"
      aria-label="Site footer"
    >
      {/* Top glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(240,125,0,0.35) 50%, transparent 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <a href="#" className="inline-flex items-center gap-2.5 mb-5" aria-label="Techie Taste home">
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-saffron-400 to-ember-500 flex items-center justify-center text-charcoal-950 shadow-lg">
                <RiRestaurant2Line size={17} aria-hidden="true" />
              </span>
              <span className="font-display font-bold text-xl">
                <span className="text-gold-shimmer" style={{ backgroundSize: "200% auto" }}>
                  Techie
                </span>
                <span className="text-cream-100"> Taste</span>
              </span>
            </a>
            <p className="font-body text-sm text-cream-200/45 leading-relaxed mb-5 max-w-xs">
              Authentic North Indian flavours, served with warmth, in the heart
              of Greater Noida.
            </p>
            {/* Google rating mini badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cream-400/10 bg-cream-400/5 text-xs font-body text-cream-200/50">
              <SiGoogle size={11} aria-hidden="true" />
              <span>5.0 ★ · 45 Google Reviews</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display font-semibold text-sm text-cream-100 mb-5 uppercase tracking-widest">
              Quick Links
            </h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="font-body text-sm text-cream-200/50 hover:text-saffron-400 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="font-display font-semibold text-sm text-cream-100 mb-5 uppercase tracking-widest">
              Contact
            </h3>
            <div className="space-y-3">
              <a
                href="tel:07428554234"
                className="flex items-start gap-2.5 text-sm font-body text-cream-200/50 hover:text-saffron-400 transition-colors"
                aria-label="Call 074285 54234"
              >
                <FaPhone size={13} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>074285 54234</span>
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-sm font-body text-cream-200/50 hover:text-saffron-400 transition-colors"
                aria-label="Get directions to Techie Taste"
              >
                <FaMapMarkerAlt size={13} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
                <address className="not-italic">
                  Shop 4 &amp; 5, Choudhary Jagmal Singh Market,
                  Amrapali Dream Valley, Greater Noida 201318
                </address>
              </a>
              <div className="flex items-center gap-2.5 text-sm font-body text-cream-200/50">
                <MdAccessTime size={14} className="flex-shrink-0" aria-hidden="true" />
                <span>Open Daily · Until 12:00 AM</span>
              </div>
            </div>
          </div>

          {/* CTA column */}
          <div>
            <h3 className="font-display font-semibold text-sm text-cream-100 mb-5 uppercase tracking-widest">
              Order Now
            </h3>
            <p className="font-body text-sm text-cream-200/45 mb-5 leading-relaxed">
              Call us to place your order for dine-in, pickup, or delivery. We're
              always ready to serve.
            </p>
            <a
              href="tel:07428554234"
              className="btn-primary text-sm w-full justify-center"
              aria-label="Call now to order"
            >
              <FaPhone size={12} aria-hidden="true" />
              Call Now to Order
            </a>
            <p className="font-body text-xs text-cream-200/30 mt-3 text-center">
              ₹400–600 per person
            </p>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px mb-8"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)",
          }}
          aria-hidden="true"
        />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-body text-cream-200/30">
          <p>
            © {year} Techie Taste. All rights reserved.
          </p>
          <p>
            Shop No. 4 &amp; 5, Amrapali Dream Valley, Greater Noida, UP 201318
          </p>
        </div>
      </div>
    </footer>
  );
}
