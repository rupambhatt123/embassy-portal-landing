"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, Phone } from "lucide-react";
import websiteData from "@/data/websiteData.json";
import type { DiplomaticMissionData } from "@/types/website";

export default function ContactSection() {
  const typedData = websiteData as DiplomaticMissionData;
  const contactData =
    typedData.categories.DiplomaticMission.sections.Contact.variants
      .DiplomaticContact1;

  const consulates = contactData.consulates;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  const safeIndex = Math.min(activeIndex, Math.max(0, consulates.length - 1));
  const displayedConsulates = isMobile
    ? [consulates[safeIndex]]
    : consulates;

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev <= 0 ? consulates.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev >= consulates.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="relative w-full py-10 sm:py-14 bg-gradient-to-b from-[#07182b] via-[#0a2036] to-[#07182b] text-white overflow-hidden">
      <div className="max-w-[1350px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Heading Row + Mobile Slider Arrows */}
        <div className="flex items-end justify-between gap-3 mb-7 sm:mb-9">
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-[#00c4d6] break-words">
              {contactData.badge}
            </p>
            <h2 className="mt-1 font-serif font-bold text-white tracking-tight leading-[1.2] text-2xl sm:text-3xl lg:text-5xl overflow-visible">
              <span>{contactData.headingLine} </span>
              <span className="inline-block pr-2 italic font-medium text-[#d4af37]">
                {contactData.headingHighlight}
              </span>
            </h2>
          </div>

          {isMobile && consulates.length > 1 && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous location"
                className="w-9 h-9 rounded-full border border-white/20 bg-white/10 text-white flex items-center justify-center shadow-sm active:scale-95 transition-transform cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next location"
                className="w-9 h-9 rounded-full border border-white/20 bg-white/10 text-white flex items-center justify-center shadow-sm active:scale-95 transition-transform cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Consulates Grid (1 card on mobile with arrow slide, 3 on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {displayedConsulates.map((place, idx) => (
            <motion.article
              key={place.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="group rounded-2xl sm:rounded-3xl border border-white/15 bg-white/5 backdrop-blur-sm overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  <img
                    src={place.image}
                    alt={place.city}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-4 sm:p-5 space-y-2.5">
                  <span className="inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#d4af37]">
                    {contactData.cardTag}
                  </span>

                  <h3 className="font-serif font-bold text-white text-lg sm:text-xl group-hover:text-[#d4af37] transition-colors">
                    {place.city}
                  </h3>

                  <p className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    <MapPin className="w-4 h-4 text-[#00c4d6] mt-0.5 shrink-0" />
                    <span>{place.address}</span>
                  </p>
                </div>
              </div>

              <div className="px-4 sm:px-5 py-3.5 border-t border-white/10 flex items-center justify-between text-xs sm:text-sm">
                <a
                  href={`tel:${place.phone}`}
                  className="inline-flex items-center gap-2 font-semibold text-amber-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{place.phone}</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}