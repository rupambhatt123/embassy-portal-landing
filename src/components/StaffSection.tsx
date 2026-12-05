"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import websiteData from "@/data/websiteData.json";
import type { DiplomaticMissionData } from "@/types/website";

export default function StaffSection() {
  const typedData = websiteData as DiplomaticMissionData;
  const staffData =
    typedData.categories.DiplomaticMission.sections.Staff.variants
      .DiplomaticStaff1;

  const envoys = staffData.envoys;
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

  const safeIndex = Math.min(activeIndex, Math.max(0, envoys.length - 1));
  const displayedEnvoys = isMobile ? [envoys[safeIndex]] : envoys;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? envoys.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= envoys.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative w-full py-10 sm:py-14 bg-white text-slate-900 overflow-hidden">
      <div className="max-w-[1350px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Heading Row + Mobile Slider Arrows */}
        <div className="flex items-end justify-between gap-3 mb-7 sm:mb-9">
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-sky-800">
              {typedData.common.siteName}
            </p>
            <h2 className="mt-1 font-serif font-bold text-slate-900 tracking-tight leading-[1.2] text-2xl sm:text-3xl lg:text-5xl overflow-visible">
              <span>{staffData.headingLine1} </span>
              <span className="inline-block pr-2 italic font-medium bg-clip-text text-transparent bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600">
                {staffData.headingHighlight}
              </span>
            </h2>
          </div>

          {isMobile && envoys.length > 1 && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous team member"
                className="w-9 h-9 rounded-full border border-sky-200 bg-white text-slate-900 flex items-center justify-center shadow-sm active:scale-95 transition-transform cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next team member"
                className="w-9 h-9 rounded-full border border-sky-200 bg-white text-slate-900 flex items-center justify-center shadow-sm active:scale-95 transition-transform cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Envoys Grid (1 slide on mobile with arrow slide, 3 on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {displayedEnvoys.map((envoy, idx) => (
            <motion.article
              key={envoy.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="group rounded-2xl sm:rounded-3xl border border-sky-100 bg-gradient-to-b from-[#f0f9ff]/60 to-white p-4 sm:p-5 shadow-sm hover:shadow-md transition-all duration-300 text-center flex flex-col items-center"
            >
              <div className="w-36 h-36 sm:w-44 sm:h-44 overflow-hidden rounded-full bg-slate-900 ring-4 ring-white shadow-md mb-3.5 sm:mb-4 shrink-0">
                <img
                  src={envoy.image}
                  alt={envoy.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <h3 className="font-serif font-bold text-slate-900 text-lg sm:text-xl group-hover:text-amber-600 transition-colors">
                {envoy.name}
              </h3>

              <p className="mt-1 text-xs sm:text-sm font-semibold text-amber-600">
                {envoy.role}
              </p>

              <p className="mt-1 text-[11px] sm:text-xs font-medium text-sky-800">
                {envoy.department}
              </p>

              <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm">
                {envoy.bio}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}