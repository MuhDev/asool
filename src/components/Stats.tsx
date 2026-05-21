"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp, Users, Clock, Award } from "lucide-react";

interface Stat {
  icon: React.ElementType;
  value: number;
  suffix: string;
  label: string;
  gradient: string;
}

const stats: Stat[] = [
  {
    icon: Clock,
    value: 10,
    suffix: "+",
    label: "سنوات من الخبرة",
    gradient: "from-brand-blue to-blue-800",
  },
  {
    icon: Users,
    value: 500,
    suffix: "+",
    label: "عميل سعيد",
    gradient: "from-brand-pink to-rose-600",
  },
  {
    icon: TrendingUp,
    value: 1200,
    suffix: "+",
    label: "مشروع منجز",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: Award,
    value: 100,
    suffix: "%",
    label: "رضا العملاء",
    gradient: "from-amber-500 to-orange-500",
  },
];

function AnimatedCounter({
  target,
  suffix,
  isInView,
}: {
  target: number;
  suffix: string;
  isInView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="stats" ref={sectionRef} className="relative py-24 sm:py-32">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/[0.02] via-transparent to-brand-pink/[0.02]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-brand-pink/20 bg-brand-pink/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-brand-pink">
            إنجازاتنا بالأرقام
          </span>
          <h2 className="mb-4 text-3xl font-black sm:text-4xl lg:text-5xl">
            <span className="text-text">أرقام تتحدث </span>
            <span className="gradient-text">عن جودتنا</span>
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-8 text-center transition-all duration-500 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-2xl hover:shadow-brand-blue/10">
                {/* Top accent */}
                <div
                  className={`absolute top-0 right-0 left-0 h-1 bg-gradient-to-r ${stat.gradient} opacity-0 transition-opacity group-hover:opacity-100`}
                />

                {/* Icon */}
                <div
                  className={`mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.gradient} shadow-lg transition-transform duration-300 group-hover:scale-110`}
                >
                  <stat.icon size={24} className="text-white" />
                </div>

                {/* Number */}
                <div className="mb-2 text-4xl font-black text-text">
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    isInView={isInView}
                  />
                </div>

                {/* Label */}
                <p className="text-sm font-medium text-text-muted">
                  {stat.label}
                </p>

                {/* Background glow */}
                <div
                  className={`absolute -bottom-10 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full bg-gradient-to-br ${stat.gradient} opacity-0 blur-2xl transition-opacity group-hover:opacity-10`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
