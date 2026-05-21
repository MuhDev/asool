"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import heroBg from "@/assets/images/hero_background.png";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      {/* Background Image */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={heroBg.src}
          alt="Hero Background"
          className="h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-bg/80" />
      </div>

      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="animate-blob absolute -top-40 -right-40 h-80 w-80 rounded-full bg-brand-blue/10 blur-3xl" />
        <div className="animate-blob animation-delay-2000 absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-brand-pink/10 blur-3xl" />
        <div className="animate-blob animation-delay-4000 absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, var(--color-brand-blue) 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-brand-pink/20 bg-brand-pink/10 px-4 py-2 text-sm text-brand-pink"
        >
          <Sparkles size={14} />
          <span>شريكك الإبداعي في عالم الإعلان</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
        >
          <span className="text-text">
            نحوّل أفكارك إلى
          </span>
          <br />
          <span className="gradient-text">واقع إعلاني مُبهر</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-text-muted sm:text-xl"
        >
          من التصميم الإبداعي إلى التنفيذ الاحترافي — نقدم حلول دعاية وإعلان
          متكاملة ترتقي بعلامتك التجارية وتجعلها تتألق في سوق المنافسة.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <motion.a
            href="#services"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-blue px-8 py-4 text-base font-bold text-white shadow-lg shadow-brand-blue/25 transition-all hover:-translate-y-1 hover:bg-brand-blue/90 hover:shadow-brand-blue/40"
            whileTap={{ scale: 0.95 }}
          >
            استكشف خدماتنا
          </motion.a>

          <motion.a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-surface border border-border px-8 py-4 text-base font-bold text-brand-blue shadow-sm transition-all hover:-translate-y-1 hover:border-brand-pink/30 hover:text-brand-pink"
            whileTap={{ scale: 0.95 }}
          >
            احصل على عرض سعر
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.5 },
          y: { delay: 1.5, duration: 2, repeat: Infinity },
        }}
      >
        <div className="flex flex-col items-center gap-2 text-text-muted">
          <span className="text-xs">اكتشف المزيد</span>
          <ArrowDown size={18} />
        </div>
      </motion.a>
    </section>
  );
}
