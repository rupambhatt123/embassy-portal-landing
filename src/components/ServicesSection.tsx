"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import websiteData from "@/data/websiteData.json";
import type { DiplomaticMissionData } from "@/types/website";

function toAnchorId(path: string): string {
  const hashIndex = path.indexOf("#");
  if (hashIndex !== -1) {
    return path.slice(hashIndex + 1).trim();
  }
  return path.replace(/^\/+|\/+$/g, "");
}

export default function ServicesSection() {
  const typedData = websiteData as DiplomaticMissionData;
  const servicesData =
    typedData.categories.DiplomaticMission.sections.Services.variants
      .DiplomaticServices1;
  const contactTargetId = toAnchorId(
    typedData.categories.DiplomaticMission.sections.Contact.variants
      .DiplomaticContact1.button.href
  );

  const items = servicesData.items;
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const maxStart = Math.max(0, items.length - visibleCount);
  const safeStart = Math.min(startIndex, maxStart);
  const visibleItems = items.slice(safeStart, safeStart + visibleCount);

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(0, Math.min(prev, maxStart) - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => Math.min(maxStart, Math.min(prev, maxStart) + 1));
  };

  const handleRedirectContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(contactTargetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${contactTargetId}`);
    }
  };

  return (
    <section className="relative w-full py-10 sm:py-14 bg-white text-slate-900 overflow-hidden">
      <div className="max-w-[1350px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-9">
          <div className="overflow-visible">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-sky-800">
              {typedData.common.siteName}
            </p>
            <h2 className="mt-1 font-serif font-bold text-slate-900 tracking-tight leading-[1.2] text-2xl sm:text-3xl lg:text-5xl overflow-visible">
              <span>{servicesData.headingLine1}</span>
              <span className="inline-block px-2 py-1 italic font-medium bg-clip-text text-transparent bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600">
                {servicesData.headingHighlight}
              </span>
            </h2>
          </div>

          {items.length > visibleCount && (
            <div className="flex items-center gap-2.5 self-end sm:self-auto">
              <button
                type="button"
                onClick={handlePrev}
                disabled={safeStart === 0}
                aria-label="Previous service"
                className="w-10 h-10 rounded-full border border-sky-200 bg-white text-slate-900 flex items-center justify-center shadow-sm hover:border-amber-500 hover:text-amber-600 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={safeStart >= maxStart}
                aria-label="Next service"
                className="w-10 h-10 rounded-full border border-sky-200 bg-white text-slate-900 flex items-center justify-center shadow-sm hover:border-amber-500 hover:text-amber-600 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleItems.map((service, idx) => (
            <motion.article
              key={service.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="group rounded-2xl sm:rounded-3xl border border-sky-100 bg-gradient-to-b from-[#f0f9ff]/60 to-white p-4 sm:p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl sm:rounded-2xl bg-slate-900 mb-3.5 sm:mb-4">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <span className="inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-100/80 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full">
                  {service.tag}
                </span>

                <h3 className="mt-2.5 font-serif font-bold text-slate-900 text-base sm:text-xl leading-snug group-hover:text-amber-600 transition-colors">
                  {service.title}
                </h3>

                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-sky-700">
                  <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>{service.time}</span>
                </span>

                <a
                  href={`#${contactTargetId}`}
                  onClick={handleRedirectContact}
                  className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-slate-900 hover:text-amber-600 transition-colors shrink-0"
                >
                  <span>{servicesData.viewDossierText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}