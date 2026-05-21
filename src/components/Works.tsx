"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

interface WorkItem {
  id: number;
  url: string;
  title: string;
  category: string;
}

const workItems: WorkItem[] = [
  {
    id: 1,
    url: "https://lh3.googleusercontent.com/sitesv/AA5AbUBLbEFWHPgxrmahrcwJhV9xohnTiWXDuK98JYEOhWDSDSkUeNRUiUQSQ0boAfvH98C73uSG9eO2ktil4M4gjs--iwlpU4X26B6kQjiYhZ5bJ35G9ivTshB_Q9PyWt0FiMHSndav6NmURg5xt9SNjtO_4e4MP6O_prZbQ5q5rFllGliTpMT3u_X4Vw4a8L83_wbYiOj36ey65srTiVJFtR6sU-Ti3xA0uSh_apI=w1280",
    title: "لوحة حروف بارزة معدنية مضيئة",
    category: "حروف بارزة",
  },
  {
    id: 2,
    url: "https://lh3.googleusercontent.com/sitesv/AA5AbUAcWFEtuLbfFNnkEQQwji6VTdSKDr13UUFmHJRWRa88whmZgDSN5pYlxBHJVU0yCZ66vVXIbTKGbvnqD49-IDF9z74wuXpsoACtxjt7VRLtQXfLhLZLXHiu3V2VlJ-JppQ7ImSSD_2B-H19NZrBo9XeTAPKuuPT11G3P98HaI3jGKYEUeDjiaKiEaY3Db_bsgSlm-IhlC1mtxPMau5rLDwWN5I4anwilWTr=w1280",
    title: "واجهة لوحة إعلانية خارجية فاخرة",
    category: "لوحات خارجية",
  },
  {
    id: 3,
    url: "https://lh3.googleusercontent.com/sitesv/AA5AbUB7pWuJyNhyMEzQcw7ooYjCW4ignEGzk9AFLWMf1Q0k6QsQUB8GRAwHuOolPLyWfch9-yzjiVqy6wRJdHx0TJT7BdwODREizykgpgg5BiEudplFETxiYJvTc997SeJo5WNsxtmojL1TzzfWVB2GwcjT07qg99lI7VsMPaqAayVG2lbjDcL6Wfg9qJoPrJoBKoHl5LXAbbJ-1iFqZBiCHeV3uV0fbhO7tVSSJjw=w1280",
    title: "هوية وشعار مضيء لشركة تجارية",
    category: "حروف بارزة",
  },
  {
    id: 4,
    url: "https://lh3.googleusercontent.com/sitesv/AA5AbUDTd2qsB0dXj4sebHmTOA_wOOoWLNu4Yo7xZco6nIfnw0RnI8OgKfzhGrCnLyG2FlQTF2BmIemM4tXddBdyv0K4smdTlZE8tySbvwMeT6YdKDhRZ1oobSOHF_DkjdkW6STDDTBaAu2hZY3McJ0xbvkrbMJ2od_YBScGIx3RLMorlwuFtHjwGtF5DOOz3lj_PVIYWvvdeuWBP5Hwo47hrKh6LkcFJiH634k5Sig=w1280",
    title: "شعار داخلي وحروف بارزة ذهبية للمكاتب",
    category: "لوحات داخلية",
  },
  {
    id: 5,
    url: "https://lh3.googleusercontent.com/sitesv/AA5AbUBBrJ7slLUt-KWuL3zAyS3IqAbixnsRRalDgtWpdGyoJoiRUjwMlBDv8cFn74yPzDQ2tOv-cExEGxYrU2TuSRM1FNfWhwbzNIFYGQfIY8idLq-z2yhWsJ91JLVrSsjcMxI0Mus1E-dRI9YxhojXbuWN__SkLeFi6j7qkILg6B1G_qMEV-EaUYKgbqIeHYM2fgAB3jOuEFggikWtqhj-ILhx0O6GfkBmvhuZ=w1280",
    title: "شعار مضيء بخلفية إكريليك فاخرة",
    category: "لوحات داخلية",
  },
  {
    id: 6,
    url: "https://lh3.googleusercontent.com/sitesv/AA5AbUBz1R8XaAhT1N2zcQcYq56EdCEuKoV3iUp3rnJ9STaPRSMH-S1MIGdBNGpfuUpzTt7X9CqViAw7ICPJ86eiysoDImyekg3f991ji9ZeNDUBxWuY3pwMbdrVm_J_IKevtLKBUYn4o72DxcOMukLe2KJjWLiMbG6C51gNMZfGUNfAOx3r7nIW0EaRlOq1OMEc4tE63IadYscGWe9ZvKNzfhwTzH9-4KAoaGlxVi8=w1280",
    title: "لوحة حروف بارزة حمراء مضيئة للواجهات",
    category: "حروف بارزة",
  },
  {
    id: 7,
    url: "https://lh3.googleusercontent.com/sitesv/AA5AbUBevGqsVigsNTumPCo0Ub5P9Zy_McS9Bd1ARdmH_O78uttDYgZgg1wztIykIKObSmrGx9gPtSliDAJ6iy_qy3CfiUWM37H4hQqsg_eP6Oe36bBINzNp5rB-RYYpKiIe129rTCe6TkanIp9eQH1D2XbJtkZUR9YLLaGq8vo5X2_dAdQzvmpSo93Qdmq9JFSfXprXVOFfz2MYj-j9y1IQKN5VJpzWpxTfbA=w1280",
    title: "لوحة حروف بارزة ستانلس ستيل مصقول",
    category: "حروف بارزة",
  },
  {
    id: 8,
    url: "https://lh3.googleusercontent.com/sitesv/AA5AbUDgxLAzTp6FuwZoYppYskwQDVhIcHdc_IeNzu7uCwRCP2US1c7k5zocta5cxXEbSXI8ptS23IeZ2cfQ3vh5z73oLyBXf-E21IBpz6U2x6p4WKkVWt9DZN_k1-ldCzamHAps8txJxbq6aNQkrG3SJXYtCaGFJWHr3EF1lQo7UkBbAx3L1fv3wfWG3eHbW43U4TXX2nn4A7fEEga8FWH7mhS6jk2XSCnUxWOzJjI=w1280",
    title: "حروف مضيئة إضاءة خلفية هالو (Halo)",
    category: "حروف بارزة",
  },
  {
    id: 9,
    url: "https://lh3.googleusercontent.com/sitesv/AA5AbUCm7FomoBIt9fwYlhd5M45aFm4GxQGkXJcgKSyGMgsmlaFcYuPliSQ7XsiI3wJu-RguCze-RzKY8w0GUfilrlStbb4pKfwe9K-OtSvvvYTWGFzsa1G079XOF4yb_vzyakzuG-R0fNRQrlPmtvfhHGUIbhDvgywT90RFu-EWZDpQ-p5k-a4fjtBzI3I_Uh2XaY7CCtAXh9V_EvSC7nixIDM58wwxFibj_rci=w1280",
    title: "شعار وحروف بارزة فاخرة في استقبال شركة",
    category: "لوحات داخلية",
  },
  {
    id: 10,
    url: "https://lh3.googleusercontent.com/sitesv/AA5AbUB4XqDEpbxNRFEdoCkCq88tM7_69oc2fWjN6WXt3JOUA4qislCfI8gt0XzCbzTMqeDGH8RlsTCLiz9OTdazR2tNeMVGS9twS9NgW0gvrpRskcif1Rm9KVT-bJ_vyFHZB1pPbTC5YwnIT-BpWdmtfAWTaGZ9NyottyQAqwK52GMzsWeKGmzBfSUrhu5Fn30Nga82nSupcrf47fHYiAwfeth-OGk7FQaU4xqH29U=w1280",
    title: "واجهة إعلانية مضيئة لمجمع تجاري",
    category: "لوحات خارجية",
  },
  {
    id: 11,
    url: "https://lh3.googleusercontent.com/sitesv/AA5AbUDyTtF7cm_6B9CQeO0okPk8mf3yBVkR44Jb9g7eAujIQ2I6QcXIissT3TgUfXOMBQKyUpNa2B-H7VvH1r79S8T4_E1_2y2d8XXdmRzHTPfirC_X7UdqqUxElSYfEE68FT25o59Dm31eoH40dCfL8jhRgQvbv6HE-wjuOgNTy3P7cVjOmgaM9YOQT7s7UnDLfo31Dfqmwk8KMjVZr2mkk7XiWlpKEGAJOwmhj5g=w1280",
    title: "تفاصيل حروف بارزة بتشطيب ليزر دقيق",
    category: "حروف بارزة",
  },
  {
    id: 12,
    url: "https://lh3.googleusercontent.com/sitesv/AA5AbUCGLPeWTt3HSECUArqgmvXL5B8xqPIBDOX4dLxmV9GVXiFN-2EKwbXoZ_A_a5sGvyyG8s9PYStbj7CA3dlnK-RVt7XZkUNPt4suyuAhx3VAJOg6DsvOyws3HKvlnSlMG89-L9bHvbIZoOZ2GwsM8IwqXEzRXErYH6HoRLNY5NUgwr8ZcX8hpPx8=w1280",
    title: "لوحة إعلانية خارجية للواجهات والمحلات",
    category: "لوحات خارجية",
  },
  {
    id: 13,
    url: "https://lh3.googleusercontent.com/sitesv/AA5AbUCSjQ0ml5iRg8kdDQacv_RTfjeyvV4DNUktyq4_PdUYJUbiCIhEBQk2d2pkw66vogJVwrspRHgCj6t0KNVgZMODhd8eEkqmbBh6pqMY9y7eE3Y1M_i48MSRcQFOPDVe_jZSGWAKWVto6eLGDk2RWA7nApjSlxNL0KQY5HXQCmhNfB7PoT7f0N45=w1280",
    title: "شعار وحروف مضيئة للمعارض والصالات",
    category: "لوحات داخلية",
  },
  {
    id: 14,
    url: "https://lh3.googleusercontent.com/sitesv/AA5AbUD-5aMDRN0E53x6dQHRpYYmA699naxceAdltnDzOmHiP0caTlkGbNJXAoQncM46NYxkS9lMVt91xpdYOiWl_ZbCRJlooVlGhl41zDyBN_LwPjb66jAEDfcRiVfHbYyj9sVGKviNMmdIzuaXBO46jY-LHxZ7QzS7voom3eGZfeyUexvr1NQxHzONUMWSofE0WLJP9eCaxPP3Xa0aDVNsRofeWkHF0Pt703sQ=w1280",
    title: "لوحة استقبال رئيسية ستانلس ستيل ذهبي",
    category: "لوحات داخلية",
  },
  {
    id: 15,
    url: "https://lh3.googleusercontent.com/sitesv/AA5AbUDOihpcc5nQI_qsJl9wby2owJqQYHuOsYkB3_rjW6o5PnT12vPwMBUJIlSMdKrHf5GeMcidzwp6m7Ug4LpfXhL7wqXRLl42kYPz2UAumr4TAWBFVFqT3ZaU-wQ4ZUCbafWDz-_HRllWPrEkSQKpuyOQSkJ1EzOfKUVd0ngML1lzXjjliNSdJAzkfSQ=w1280",
    title: "شعار وحروف بارزة لعلامة تجارية كبرى",
    category: "حروف بارزة",
  },
  {
    id: 16,
    url: "https://lh3.googleusercontent.com/sitesv/AA5AbUBu231uNiyDCXIHgzMAFGvkgj51Hw727bFmLIyw1NBxshOV84UROpFe7-Aw6VNEFTrfciRmw2vZFN4AYNg3ooDDmLt_3woESenPqL4U75S5qwwGRMkAZyKAFBSlUKOWIPaykm0salOOd1lUxO7HomU7t_M2nXJmNXHAenpSuIdYJ7RESFEOj4bSL608j42TGNyAWMd62FFnMuXNnoQtgKLAWCTE_1JyQQvcx3A=w1280",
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
              className={`rounded-full px-6 py-2 text-sm font-bold transition-all duration-300 ${
                activeCategory === category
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
