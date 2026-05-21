"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Target, Eye, Award } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "رسالتنا",
    description:
      "نؤمن أن الإعلان ليس مجرد صورة جميلة أو فكرة لافتة، بل هــــو رسالة تصل للقلب والعقل، وتصنع فرقا حقيقيا في وعي الجمهور وسلــــــوكهم رسالتنا هي أن نكون شركاء نجـــــاح لكل عميل، ترافقه خطوة بخطوة في رحلته التسويقية، ونمنحه الأدوات البصرية والإبداعية التي ترفـــــــع من قيمة علامته التجارية وتضعها في مكانها الصحيح.",
    gradient: "from-brand-blue to-blue-800",
  },
  {
    icon: Eye,
    title: "رؤيتنا",
    description:
      "أن نكون الخيار الأول والرائد في مجال الدعاية والإعلان على مستوى المنطقة، ونرسم معالم الإبداع في صناعة الإعلان العربي.",
    gradient: "from-brand-pink to-rose-600",
  },
  {
    icon: Award,
    title: "قيمنا",
    description:
      "نلتزم بأعلى معايير الجودة والابتكار والشفافية في كل مشروع. نؤمن بأن نجاح عملائنا هو مقياس نجاحنا الحقيقي.",
    gradient: "from-cyan-500 to-blue-500",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-brand-pink/20 bg-brand-pink/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-brand-pink">
            من نحن
          </span>
          <h2 className="mb-4 text-3xl font-black sm:text-4xl lg:text-5xl">
            <span className="text-text">خبرة تمتد لسنوات </span>
            <span className="gradient-text">من التميز الإعلاني</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-text-muted">
            شركة أصول التميز للدعاية والإعلان — شريكك الموثوق في رحلة بناء
            حضور إعلاني قوي ومؤثر يترك بصمة لا تُنسى.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-surface p-8 transition-all duration-500 hover:border-brand-blue/30 hover:shadow-xl hover:shadow-brand-blue/5">
                {/* Gradient Accent Line */}
                <div
                  className={`absolute top-0 right-0 left-0 h-1 bg-gradient-to-r ${feature.gradient} opacity-0 transition-opacity group-hover:opacity-100`}
                />

                {/* Icon */}
                <div
                  className={`mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.gradient} shadow-lg`}
                >
                  <feature.icon size={22} className="text-white" />
                </div>

                {/* Content */}
                <h3 className="mb-3 text-xl font-bold text-text">
                  {feature.title}
                </h3>
                <p className="leading-relaxed text-text-muted">
                  {feature.description}
                </p>

                {/* Hover Glow */}
                <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-brand-blue/5 blur-3xl transition-all duration-500 group-hover:bg-brand-blue/10" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
