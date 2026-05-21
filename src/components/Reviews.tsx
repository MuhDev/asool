"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Star, MessageSquare, MapPin, ExternalLink, ArrowLeft, ArrowRight } from "lucide-react";

interface Review {
  id: number;
  name: string;
  avatarColor: string;
  avatarChar: string;
  role: string;
  rating: number;
  date: string;
  text: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "ياسر غلاب",
    avatarColor: "bg-red-500",
    avatarChar: "ي",
    role: "",
    rating: 5,
    date: "قبل 4 شهور",
    text: "من أفضل المحلات في مجال الطباعة واللوحات البارزة ..معاملة حسنة ومواعيد ممتازة ..وسعر أقل بأفضل جودة ..بارك الله فيكم"
  },
  {
    id: 2,
    name: "عليان مدني",
    avatarColor: "bg-purple-500",
    avatarChar: "ع",
    role: "",
    rating: 5,
    date: "قبل اربع شهور",
    text: "ما شاء الله شغلهم ولا غلطة والطباعة عندهم عالية الجودة اي طباعة لا تتعداهم واحلى ما فيهم التزامهم بالوقت"
  },
  {
    id: 3,
    name: "ابو انس الحربي",
    avatarColor: "bg-blue-500",
    avatarChar: "ا",
    role: "",
    rating: 5,
    date: "قبل 7 شهور",
    text: "افضل محل دعااية واعلان في جده واشكر الاستاذ ابو احمد المسؤول الاول وانصح بالتعامل معهم وهذه شهاده احاسب بها امام الله ونرجو ان نكون عند حسن ظنهم"
  },
  {
    id: 4,
    name: "السيد ابو الناظر",
    avatarColor: "bg-emerald-500",
    avatarChar: "ا",
    role: "",
    rating: 5,
    date: "قبل سنة",
    text: "شركة ممتاز جدا انصح بتعامل معهم"
  },
  {
    id: 5,
    name: "احمد بن عبدالله",
    avatarColor: "bg-amber-500",
    avatarChar: "ا",
    role: "",
    rating: 5,
    date: "قبل 3 سنين",
    text: "لو فيه اكثر من ٥ نجوم فالتقيم عطيتها ابو احمد الله يعطيه العافيه وشغلهم مرتب ونظيف واخلاص وامانه واسعار اقل من المحلات الثانيه 🤍👍🏻"
  }
];

const googleMapsUrl = "https://maps.app.goo.gl/SfL7Ta12P8QJZePQ8";

export default function Reviews() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden bg-bg"
    >
      {/* Background accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-brand-pink/5 blur-3xl" />
      <div className="absolute top-0 left-0 h-[300px] w-[300px] rounded-full bg-brand-blue/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid gap-12 lg:grid-cols-3 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:col-span-1 text-right"
          >
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-brand-blue/20 bg-brand-blue/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-brand-blue">
              <MapPin size={12} />
              تقييمات Google Maps
            </span>
            <h2 className="mb-4 text-3xl font-black sm:text-4xl lg:text-5xl leading-tight">
              <span className="text-text">آراء شركاء </span>
              <span className="gradient-text">النجاح</span>
            </h2>
            <p className="text-lg text-text-muted mb-6 leading-relaxed">
              نفخر بثقة عملائنا الكرام في كافة القطاعات. تقييماتنا على خرائط جوجل تعكس تفانينا في تقديم أعلى مستويات الجودة والدقة في كل لوحة ومشروع نقوم بتنفيذه.
            </p>

            {/* Google Rating Summary widget */}
            <div className="rounded-3xl border border-border bg-surface/50 p-6 backdrop-blur-md shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <svg className="h-10 w-10 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <div className="text-right">
                  <div className="text-2xl font-black text-text">4.7 / 5.0</div>
                  <div className="text-xs text-text-muted font-bold">بناءً على أكثر من 60 تقييم</div>
                </div>
              </div>

              {/* 5-star rating */}
              <div className="flex gap-1 mb-6 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-xl bg-brand-blue text-white px-4 py-2.5 text-center text-xs font-bold shadow-md hover:bg-brand-blue/90 transition-all flex items-center justify-center gap-1.5"
                >
                  <span>أضف تقييمك</span>
                  <MessageSquare size={14} />
                </a>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-xl border border-border bg-surface text-text-muted hover:text-text hover:border-brand-blue/30 px-4 py-2.5 text-center text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                >
                  <span>موقعنا على الخريطة</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Desktop/Tablet Grid View & Mobile Carousel */}
          <div className="lg:col-span-2 relative">
            {/* Desktop Carousel View */}
            <div className="hidden md:grid gap-6 grid-cols-2">
              {reviews.slice(0, 4).map((review, index) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4, borderColor: "var(--color-brand-blue)" }}
                  className="rounded-3xl border border-border bg-surface/40 p-6 backdrop-blur-md text-right flex flex-col justify-between transition-all duration-300 relative group"
                >
                  {/* Google Maps Logo Icon absolute top right */}
                  <span className="absolute top-6 left-6 text-zinc-300 opacity-60 group-hover:text-brand-blue group-hover:opacity-100 transition-colors">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  </span>

                  <div>
                    {/* User Header */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`h-11 w-11 rounded-full flex items-center justify-center text-white font-black text-lg ${review.avatarColor}`}>
                        {review.avatarChar}
                      </div>
                      <div className="text-right">
                        <h4 className="text-sm font-black text-text">{review.name}</h4>
                        <span className="text-[10px] text-text-muted font-bold block">{review.role}</span>
                      </div>
                    </div>

                    {/* Stars & Date */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex gap-0.5 text-amber-500">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} size={12} fill="currentColor" />
                        ))}
                      </div>
                      <span className="text-[10px] text-text-muted">{review.date}</span>
                    </div>

                    {/* Text */}
                    <p className="text-sm leading-relaxed text-text/90 pr-1 mb-4">
                      "{review.text}"
                    </p>
                  </div>

                  {/* Verification Badge */}
                  <div className="border-t border-border/50 pt-3 flex items-center justify-between text-[10px] text-text-muted">
                    <span className="flex items-center gap-1 text-emerald-600 font-bold dark:text-emerald-400">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      تقييم موثق 100%
                    </span>
                    <span className="font-semibold">عبر خرائط جوجل</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Mobile Carousel View */}
            <div className="md:hidden relative">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="rounded-3xl border border-border bg-surface p-6 text-right shadow-lg shadow-black/5"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`h-11 w-11 rounded-full flex items-center justify-center text-white font-black text-lg ${reviews[currentIndex].avatarColor}`}>
                      {reviews[currentIndex].avatarChar}
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-text">{reviews[currentIndex].name}</h4>
                      <span className="text-[10px] text-text-muted font-bold block">{reviews[currentIndex].role}</span>
                    </div>
                  </div>
                  <span className="text-zinc-400">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <div className="flex gap-0.5 text-amber-500">
                    {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-[10px] text-text-muted">{reviews[currentIndex].date}</span>
                </div>

                <p className="text-sm leading-relaxed text-text/90 mb-4 min-h-[80px]">
                  "{reviews[currentIndex].text}"
                </p>

                <div className="border-t border-border/50 pt-3 flex items-center justify-between text-[10px] text-text-muted">
                  <span className="flex items-center gap-1 text-emerald-600 font-bold">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    تقييم موثق
                  </span>
                  <span>عبر خرائط جوجل</span>
                </div>
              </motion.div>

              {/* Navigation buttons */}
              <div className="flex items-center justify-center gap-4 mt-6">
                <button
                  onClick={prevReview}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text transition-all hover:scale-105"
                  aria-label="التقييم السابق"
                >
                  <ArrowRight size={18} />
                </button>
                <span className="text-xs font-semibold text-text-muted">
                  {currentIndex + 1} / {reviews.length}
                </span>
                <button
                  onClick={nextReview}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text transition-all hover:scale-105"
                  aria-label="التقييم التالي"
                >
                  <ArrowLeft size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
