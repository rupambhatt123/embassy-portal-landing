"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Globe2, Scale, ShieldCheck, Users2 } from "lucide-react";
import websiteData from "@/data/websiteData.json";
import type { DiplomaticMissionData } from "@/types/website";

const HIGHLIGHT_ICONS = {
  ShieldCheck,
  Globe2,
  Users2,
  Scale,
};

function toAnchorId(path: string): string {
  const hashIndex = path.indexOf("#");
  if (hashIndex !== -1) {
    return path.slice(hashIndex + 1).trim();
  }
  return path.replace(/^\/+|\/+$/g, "");
}

export default function AboutSection() {
  const typedData = websiteData as DiplomaticMissionData;
  const aboutData =
    typedData.categories.DiplomaticMission.sections.About.variants.DiplomaticAbout1;

  const targetId = toAnchorId(aboutData.ctaButton.href);

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${targetId}`);
    }
  };

  return (
    <section className="relative w-full py-10 sm:py-14 bg-gradient-to-b from-white via-[#f0f9ff] to-[#fffaf0] text-slate-900 overflow-hidden">
      <div className="max-w-[1350px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
        {/* Left Visuals */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-5 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="col-span-2 aspect-[16/9] sm:aspect-[16/10] w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-slate-900 ring-2 sm:ring-4 ring-white shadow-lg"
          >
            <img
              src={aboutData.images.arch}
              alt={aboutData.headingLine1}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>

          <div className="aspect-[4/3] w-full overflow-hidden rounded-xl sm:rounded-2xl bg-slate-900 ring-2 sm:ring-4 ring-white shadow-md">
            <img
              src={aboutData.images.circle}
              alt={aboutData.badge}
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="aspect-[4/3] w-full overflow-hidden rounded-xl sm:rounded-2xl bg-slate-900 ring-2 sm:ring-4 ring-white shadow-md">
            <img
              src={aboutData.images.blob}
              alt={aboutData.headingLine2}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 space-y-3.5 sm:space-y-4 text-left"
        >
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-sky-800">
            {aboutData.badge}
          </p>

          <h2 className="font-serif font-bold text-slate-900 tracking-tight leading-[1.15] text-2xl sm:text-3xl lg:text-5xl break-words">
            <span className="block">{aboutData.headingLine1}</span>
            <span className="block mt-1 italic font-medium bg-clip-text text-transparent bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600">
              {aboutData.headingLine2}
            </span>
          </h2>

          <p className="text-xs sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            {aboutData.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {aboutData.highlights.map((item) => {
              const Icon =
                HIGHLIGHT_ICONS[item.icon as keyof typeof HIGHLIGHT_ICONS];
              return (
                <div
                  key={item.title}
                  className="p-3 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/90 border border-sky-100 shadow-sm flex items-start gap-2.5 sm:gap-3"
                >
                  {Icon && (
                    <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                  )}
                  <div className="min-w-0">
                    <h3 className="font-serif font-bold text-slate-900 text-sm sm:text-base">
                      {item.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <a
              href={`#${targetId}`}
              onClick={handleCtaClick}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-slate-950 shadow-md hover:scale-[1.02] transition-transform"
            >
              <span>{aboutData.ctaButton.text}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}