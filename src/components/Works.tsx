"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

// Local image imports
import work1 from "@/assets/images/works/1.jpg";
import work2 from "@/assets/images/works/2.jpg";
import work3 from "@/assets/images/works/3.jpg";
import work4 from "@/assets/images/works/4.jpg";
import work5 from "@/assets/images/works/5.jpg";
import work6 from "@/assets/images/works/6.jpg";
import work7 from "@/assets/images/works/7.jpg";
import work8 from "@/assets/images/works/8.jpg";
import work10 from "@/assets/images/works/10.jpg";
import work11 from "@/assets/images/works/11.jpg";
import work12 from "@/assets/images/works/12.jpg";
import work13 from "@/assets/images/works/13.jpg";
import work15 from "@/assets/images/works/15.jpg";
import work16 from "@/assets/images/works/16.jpg";

interface WorkItem {
  id: number;
  url: string;
  title: string;
  category: string;
}

const workItems: WorkItem[] = [
  {
    id: 1,
    url: work1.src,
    title: "لوحة حروف بارزة معدنية مضيئة",
    category: "حروف بارزة",
  },
  {
    id: 2,
    url: work2.src,
    title: "واجهة لوحة إعلانية خارجية فاخرة",
    category: "لوحات خارجية",
  },
  {
    id: 3,
    url: work3.src,
    title: "هوية وشعار مضيء لشركة تجارية",
    category: "حروف بارزة",
  },
  {
    id: 4,
    url: work4.src,
    title: "شعار داخلي وحروف بارزة ذهبية للمكاتب",
    category: "لوحات داخلية",
  },
  {
    id: 5,
    url: work5.src,
    title: "شعار مضيء بخلفية إكريليك فاخرة",
    category: "لوحات داخلية",
  },
  {
    id: 6,
    url: work6.src,
    title: "لوحة حروف بارزة حمراء مضيئة للواجهات",
    category: "حروف بارزة",
  },
  {
    id: 7,
    url: work7.src,
    title: "لوحة حروف بارزة ستانلس ستيل مصقول",
    category: "حروف بارزة",
  },
  {
    id: 8,
    url: work8.src,
    title: "حروف مضيئة إضاءة خلفية هالو (Halo)",
    category: "حروف بارزة",
  },

  {
    id: 10,
    url: work10.src,
    title: "واجهة إعلانية مضيئة لمجمع تجاري",
    category: "لوحات خارجية",
  },
  {
    id: 11,
    url: work11.src,
    title: "تفاصيل حروف بارزة بتشطيب ليزر دقيق",
    category: "حروف بارزة",
  },
  {
    id: 12,
    url: work12.src,
    title: "لوحة إعلانية خارجية للواجهات والمحلات",
    category: "لوحات خارجية",
  },
  {
    id: 13,
    url: work13.src,
    title: "شعار وحروف مضيئة للمعارض والصالات",
    category: "لوحات داخلية",
  },
  {
    id: 15,
    url: work15.src,
    title: "شعار وحروف بارزة لعلامة تجارية كبرى",
    category: "حروف بارزة",
  },
  {
    id: 16,
    url: work16.src,
    title: "لوحة جدارية ضخمة للشركات والمباني",
    category: "لوحات خارجية",
  },
];

const categories = ["الكل", "حروف بارزة", "لوحات خارجية", "لوحات داخلية"];

export default function Works() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);

  const filteredWorks = workItems.filter(
    (item) => activeCategory === "الكل" || item.category === activeCategory
  );

  return (
    <section
      id="works"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-surface/30 border-y border-border"
    >
      {/* Background accent elements */}
      <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-brand-blue/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-brand-pink/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-brand-blue/20 bg-brand-blue/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-brand-blue">
            معرض أعمالنا
          </span>
          <h2 className="mb-4 text-3xl font-black sm:text-4xl lg:text-5xl">
            <span className="text-text">إبداعات تنبض </span>
            <span className="gradient-text">بالتميز والدقة</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-text-muted">
            نستعرض معكم نخبة من مشاريعنا المنفذة وتصاميم الهوية واللوحات الإعلانية والحروف البارزة التي نفخر بها لعملائنا في شتى القطاعات.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12 flex flex-wrap justify-center gap-3"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-6 py-2 text-sm font-bold transition-all duration-300 ${activeCategory === category
                ? "bg-brand-blue text-white shadow-lg shadow-brand-blue/25 scale-105"
                : "bg-surface border border-border text-text-muted hover:border-brand-blue/30 hover:text-text"
                }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Works Grid */}
        <motion.div
          layout
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-center"
        >
          <AnimatePresence mode="popLayout">
            {filteredWorks.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.03 }}
                onClick={() => setSelectedWork(item)}
                className="group relative aspect-square overflow-hidden rounded-3xl border border-border bg-surface cursor-pointer hover:border-brand-blue/40"
              >
                {/* Image */}
                <img
                  src={item.url}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  loading="lazy"
                />

                {/* Dark Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-6 text-right" >
                  <span className="mb-2 text-xs font-bold text-brand-pink tracking-wider">
                    {item.category}
                  </span>
                  <h4 className="text-base font-bold text-white leading-snug mb-3">
                    {item.title}
                  </h4>
                  <div className="inline-flex items-center gap-1.5 self-start text-xs font-bold text-white/90 border border-white/20 bg-white/10 rounded-full px-4 py-1.5 backdrop-blur-sm transition-colors hover:bg-white hover:text-black">
                    <span>تكبير الصورة</span>
                    <Maximize2 size={12} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedWork && (
          <LightboxModal
            work={selectedWork}
            works={filteredWorks}
            onClose={() => setSelectedWork(null)}
            onSelect={setSelectedWork}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

interface LightboxModalProps {
  work: WorkItem;
  works: WorkItem[];
  onClose: () => void;
  onSelect: (work: WorkItem) => void;
}

function LightboxModal({ work, works, onClose, onSelect }: LightboxModalProps) {
  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const currentIndex = works.findIndex((item) => item.id === work.id);

  const handleNext = () => {
    const nextIndex = currentIndex === works.length - 1 ? 0 : currentIndex + 1;
    onSelect(works[nextIndex]);
  };

  const handlePrev = () => {
    const prevIndex = currentIndex === 0 ? works.length - 1 : currentIndex - 1;
    onSelect(works[prevIndex]);
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, works]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex flex-col w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 p-4 md:p-6 text-white text-right"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 border border-white/10 text-white transition-all hover:bg-zinc-800 hover:scale-105"
        >
          <X size={20} />
        </button>

        {/* Info */}
        <div className="mb-4 pl-12 pr-2">
          <span className="text-xs font-bold text-brand-pink tracking-wider">
            {work.category}
          </span>
          <h3 className="text-lg md:text-xl font-black text-white mt-1">
            {work.title}
          </h3>
        </div>

        {/* Image Stage */}
        <div className="relative flex-grow flex items-center justify-center bg-zinc-900/20 rounded-2xl overflow-hidden min-h-[50vh] border border-white/5">
          <AnimatePresence mode="wait">
            <motion.img
              key={work.id}
              src={work.url}
              alt={work.title}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              className="max-w-full max-h-[60vh] object-contain rounded-lg"
            />
          </AnimatePresence>

          {/* Navigation Arrows */}
          {works.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="absolute top-1/2 left-4 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-black/60 border border-white/10 text-white backdrop-blur-sm transition-all hover:bg-black/80 hover:scale-110 active:scale-95"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={handleNext}
                className="absolute top-1/2 right-4 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-black/60 border border-white/10 text-white backdrop-blur-sm transition-all hover:bg-black/80 hover:scale-110 active:scale-95"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}
        </div>

        {/* Counter */}
        <div className="mt-4 text-center text-xs text-zinc-500 font-medium">
          الصورة {currentIndex + 1} من {works.length}
        </div>
      </motion.div>
    </motion.div>
  );
}
