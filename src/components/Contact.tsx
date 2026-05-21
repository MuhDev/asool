"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  MessageCircle,
} from "lucide-react";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="contact"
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
            تواصل معنا
          </span>
          <h2 className="mb-4 text-3xl font-black sm:text-4xl lg:text-5xl">
            <span className="text-text">دعنا نبدأ </span>
            <span className="gradient-text">مشروعك القادم</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-text-muted">
            نحن هنا لمساعدتك في تحويل أفكارك إلى واقع. تواصل معنا اليوم واحصل
            على استشارة مجانية.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="overflow-hidden rounded-2xl border border-border bg-surface p-8">
              <form className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-text"
                    >
                      الاسم الكامل
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="أدخل اسمك"
                      className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text placeholder-text-muted outline-none transition-all focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-medium text-text"
                    >
                      رقم الجوال
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="05xxxxxxxx"
                      className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text placeholder-text-muted outline-none transition-all focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-text"
                  >
                    البريد الإلكتروني
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="example@email.com"
                    className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text placeholder-text-muted outline-none transition-all focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="mb-2 block text-sm font-medium text-text"
                  >
                    الخدمة المطلوبة
                  </label>
                  <select
                    id="service"
                    className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text outline-none transition-all focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  >
                    <option value="">اختر الخدمة</option>
                    <option value="design">التصميم الجرافيكي</option>
                    <option value="print">الطباعة الاحترافية</option>
                    <option value="signs">اللوحات الإعلانية</option>
                    <option value="letters">الحروف البارزة</option>
                    <option value="branding">الهوية البصرية</option>
                    <option value="campaigns">الحملات الإعلانية</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-text"
                  >
                    تفاصيل المشروع
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="أخبرنا المزيد عن مشروعك..."
                    className="w-full resize-none rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text placeholder-text-muted outline-none transition-all focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>

                <motion.button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-blue px-8 py-4 text-base font-bold text-white shadow-lg shadow-brand-blue/25 transition-all hover:bg-brand-blue/90 hover:shadow-brand-blue/40"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Send size={18} />
                  <span>أرسل طلبك</span>
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6 lg:col-span-2"
          >
            {/* Contact Cards */}
            <div className="space-y-4">
              <ContactCard
                icon={Phone}
                title="اتصل بنا"
                detail="966551919201"
                gradient="from-brand-blue to-blue-800"
                href="tel:966551919201"
              />
              <ContactCard
                icon={MapPin}
                title="زرنا"
                detail="شارع الأمير محمد بن عبدالعزيز (التحلية)"
                detail2="تقاطع شارع مكرونة، جدة"
                gradient="from-cyan-500 to-blue-500"
                href="https://maps.app.goo.gl/F4uYQVcRCpsAJdAaA"
              />
            </div>

            {/* WhatsApp CTA */}
            <motion.a
              href="https://wa.me/966551919201"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-green-500/20 bg-green-500/5 p-6 transition-all hover:border-green-500/40 hover:bg-green-500/10"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500 shadow-lg shadow-green-500/25">
                <MessageCircle size={22} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-text">
                  تواصل عبر واتساب
                </p>
                <p className="text-sm text-text-muted">
                  966551919201
                </p>
              </div>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon: Icon,
  title,
  detail,
  detail2,
  gradient,
  href,
}: {
  icon: React.ElementType;
  title: string;
  detail: string;
  detail2?: string;
  gradient: string;
  href?: string;
}) {
  const content = (
    <>
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} shadow-lg transition-transform group-hover:scale-110`}
      >
        <Icon size={20} className="text-white" />
      </div>
      <div className="text-right">
        <p className="mb-1 text-sm font-bold text-text">
          {title}
        </p>
        <p className="text-sm text-text-muted">{detail}</p>
        {detail2 && (
          <p className="text-sm text-text-muted">
            {detail2}
          </p>
        )}
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-6 transition-all hover:border-brand-blue/30 hover:shadow-lg w-full cursor-pointer"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-6 transition-all hover:border-brand-blue/30 hover:shadow-lg w-full">
      {content}
    </div>
  );
}
