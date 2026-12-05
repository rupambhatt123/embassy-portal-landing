"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import websiteData from "@/data/websiteData.json";
import type { DiplomaticMissionData } from "@/types/website";

export default function HeroSection() {
  const typedData = websiteData as DiplomaticMissionData;
  const bannerData =
    typedData.categories.DiplomaticMission.sections.Banner.variants.DiplomaticBanner1;
  const ctaData =
    typedData.categories.DiplomaticMission.sections.Header.variants.DiplomaticHeader1.ctaButton;

  const heroSlide = bannerData.slides[0];

  return (
    <section className="relative w-full min-h-[70vh] sm:min-h-[82vh] flex items-center overflow-hidden bg-[#07182b] text-white">
      {/* Single Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${heroSlide.image}')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-[#07182b]/95 via-[#07182b]/85 sm:via-[#07182b]/80 to-[#07182b]/55 sm:to-[#07182b]/45" />
      </div>

      {/* Responsive Content */}
      <div className="relative z-10 w-full max-w-[1350px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl space-y-4 sm:space-y-5"
        >
          <p className="text-[11px] sm:text-sm font-semibold uppercase tracking-wider sm:tracking-widest text-[#d4af37] break-words">
            {typedData.common.siteName}
          </p>

          <h1 className="font-serif font-black tracking-tight leading-[1.15] text-2xl sm:text-5xl lg:text-6xl break-words">
            <span className="block">{heroSlide.titleLine1}</span>
            <span className="block mt-1 italic text-[#d4af37]">
              {heroSlide.titleHighlight}
            </span>
          </h1>

          <div className="pt-2 sm:pt-3 flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href={ctaData.path}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] via-amber-400 to-[#e2a32d] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-[#07182b] shadow-lg hover:scale-[1.02] transition-transform"
            >
              <span>{ctaData.text}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}