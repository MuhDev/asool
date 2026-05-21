"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Globe,
  MessageCircle,
  ArrowUp,
} from "lucide-react";

const quickLinks = [
  { href: "#hero", label: "الرئيسية" },
  { href: "#about", label: "من نحن" },
  { href: "#services", label: "خدماتنا" },
  { href: "#works", label: "أعمالنا" },
  { href: "#reviews", label: "آراء عملائنا" },
  { href: "#stats", label: "إنجازاتنا" },
  { href: "#contact", label: "تواصل معنا" },
];

const services = [
  "لوحات ومجسمات الأكريليك",
  "استيكرات وملصقات دعائية",
  "الطباعة الورقية الاحترافية",
  "الأعلام والرايات الرسمية",
  "الزي الموحد واليونيفورم",
  "الهدايا الدعائية والترويجية",
  "الدروع والجوائز التذكارية",
  "الأختام الرسمية للشركات",
];

const socialLinks = [
  { icon: Globe, href: "#", label: "الموقع" },
  { icon: MessageCircle, href: "#", label: "واتساب" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border bg-surface">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <img src="/logo.png" alt="أصول التميز للدعاية والإعلان" className="h-16 w-auto object-contain" />
            </div>
            <p className="mb-6 text-sm leading-relaxed text-text-muted">
              شريكك الإبداعي في عالم الدعاية والإعلان. نصنع لعلامتك التجارية
              حضوراً لا يُنسى.
            </p>

            {/* Social Links */}
            {/* <div className="flex gap-2">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-muted transition-all hover:border-brand-blue/50 hover:bg-brand-blue/10 hover:text-brand-blue"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon size={16} />
                </motion.a>
              ))}
            </div> */}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-bold text-text">
              روابط سريعة
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-text-muted transition-colors hover:text-brand-blue"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-sm font-bold text-text">
              خدماتنا
            </h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-text-muted transition-colors hover:text-brand-blue"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4 text-sm font-bold text-text">
              تواصل معنا
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone
                  size={14}
                  className="shrink-0 text-brand-blue"
                />
                <a
                  href="tel:+966551919201"
                  className="text-sm text-text-muted hover:text-brand-blue transition-colors"
                  dir="ltr"
                >
                  +966551919201
                </a>
              </div>
              {/* <div className="flex items-center gap-3">
                <MessageCircle
                  size={14}
                  className="shrink-0 text-emerald-500"
                />
                <a
                  href="https://wa.me/966551919201"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-muted hover:text-emerald-500 transition-colors"
                  dir="ltr"
                >
                  +966 55 191 9201 (واتساب)
                </a>
              </div> */}
              <div className="flex items-start gap-3">
                <MapPin
                  size={14}
                  className="mt-0.5 shrink-0 text-brand-blue"
                />
                <span className="text-sm text-text-muted leading-relaxed">
                  جدة، شارع الأمير محمد بن عبدالعزيز (التحلية)، تقاطع شارع مكرونة، 23444
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row lg:px-8">
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} أصول التميز للدعاية والإعلان. جميع
            الحقوق محفوظة.
          </p>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-muted transition-all hover:border-brand-blue/50 hover:bg-brand-blue/10 hover:text-brand-blue"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            aria-label="العودة للأعلى"
          >
            <ArrowUp size={16} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
