"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Building,
  ChevronLeft,
  ChevronRight,
  Clock,
  GraduationCap,
  Plane,
  TrendingUp,
} from "lucide-react";
import websiteData from "@/data/websiteData.json";
import type { DiplomaticMissionData } from "@/types/website";

const VISA_ICONS = {
  Plane,
  GraduationCap,
  Briefcase,
  Building,
  Award,
  TrendingUp,
};

export default function VisaSection() {
  const typedData = websiteData as DiplomaticMissionData;
  const visaData =
    typedData.categories.DiplomaticMission.sections.Visa.variants
      .DiplomaticVisa1;

  const threeVisas = visaData.visas.slice(0, 3);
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

  const safeIndex = Math.min(activeIndex, Math.max(0, threeVisas.length - 1));
  const displayedVisas = isMobile ? [threeVisas[safeIndex]] : threeVisas;

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev <= 0 ? threeVisas.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev >= threeVisas.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="relative w-full py-10 sm:py-14 bg-gradient-to-b from-[#fffaf0] via-white to-[#f0f9ff] text-slate-900 overflow-hidden">
      <div className="max-w-[1350px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Heading + Mobile Slider Arrows */}
        <div className="flex items-center justify-between gap-3 mb-7 sm:mb-9">
          <h2 className="font-serif font-bold text-slate-900 tracking-tight leading-[1.15] text-2xl sm:text-3xl lg:text-5xl">
            {visaData.headingWords.join(" ")}
          </h2>

          {isMobile && threeVisas.length > 1 && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous visa card"
                className="w-9 h-9 rounded-full border border-amber-200 bg-white text-slate-900 flex items-center justify-center shadow-sm active:scale-95 transition-transform cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next visa card"
                className="w-9 h-9 rounded-full border border-amber-200 bg-white text-slate-900 flex items-center justify-center shadow-sm active:scale-95 transition-transform cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Visas Grid (1 card on mobile with arrow slide, 3 cards on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {displayedVisas.map((visa, idx) => {
            const Icon =
              VISA_ICONS[visa.icon as keyof typeof VISA_ICONS] || Plane;
            return (
              <motion.article
                key={visa.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group rounded-2xl sm:rounded-3xl border border-amber-100 bg-white/95 p-4 sm:p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl sm:rounded-2xl bg-slate-900 mb-3.5 sm:mb-4">
                    <img
                      src={visa.image}
                      alt={visa.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2.5 right-2.5 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-slate-950 flex items-center justify-center shadow-md">
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif font-black text-lg sm:text-xl text-amber-600">
                      {visa.code}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-bold text-sky-800 bg-sky-100/80 px-2.5 py-0.5 sm:py-1 rounded-full">
                      {visa.tag}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif font-bold text-slate-900 text-base sm:text-lg leading-snug group-hover:text-amber-600 transition-colors">
                    {visa.title}
                  </h3>

                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {visa.description}
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center text-xs font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                    <span>{visa.validity}</span>
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}