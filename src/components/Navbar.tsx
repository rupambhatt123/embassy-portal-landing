"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import websiteData from "@/data/websiteData.json";
import type { DiplomaticMissionData, NavLinkItem } from "@/types/website";

function toAnchorId(path: string): string {
  const hashIndex = path.indexOf("#");
  if (hashIndex !== -1) {
    return path.slice(hashIndex + 1).trim();
  }
  const clean = path.replace(/^\/+|\/+$/g, "");
  return clean || "home";
}

export default function Navbar() {
  const typedData = websiteData as DiplomaticMissionData;
  const headerData =
    typedData.categories.DiplomaticMission.sections.Header.variants
      .DiplomaticHeader1;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(
    toAnchorId(headerData.navLinks[0].path)
  );

  const ctaId = toAnchorId(headerData.ctaButton.path);

  useEffect(() => {
    const trackedIds = Array.from(
      new Set([
        ...headerData.navLinks.map((item) => toAnchorId(item.path)),
        ctaId,
      ])
    );

    const updateActiveFromScroll = () => {
      const offset = 150;
      let currentId = trackedIds[0];

      for (const id of trackedIds) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= offset) {
            currentId = id;
          }
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 20
      ) {
        currentId = trackedIds[trackedIds.length - 1];
      }

      setActiveId(currentId);
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveFromScroll);
  }, [headerData.navLinks, ctaId]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#07182b]/95 backdrop-blur-md text-white border-b border-[#d4af37]/25">
      <div className="max-w-[1700px] mx-auto px-3 sm:px-8 lg:px-12 h-22 sm:h-24 flex items-center justify-between gap-3 sm:gap-6">
        <a
          href={`#${toAnchorId(headerData.navLinks[0].path)}`}
          onClick={(e) =>
            handleNavClick(e, toAnchorId(headerData.navLinks[0].path))
          }
          className="inline-flex items-center -ml-2 sm:-ml-8 pl-0 shrink-0"
        >
          <img
            src={headerData.logo}
            alt={typedData.common.siteName}
            className="h-14 sm:h-20 lg:h-22 w-auto object-contain transition-transform duration-200 hover:scale-[1.02]"
          />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center justify-center flex-1 gap-8 xl:gap-11 px-6"
        >
          {headerData.navLinks.map((item: NavLinkItem) => {
            const sectionId = toAnchorId(item.path);
            const isActive = activeId === sectionId;

            return (
              <a
                key={item.title}
                href={`#${sectionId}`}
                onClick={(e) => handleNavClick(e, sectionId)}
                className={`relative text-xs font-bold tracking-widest py-2 transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-[#d4af37]"
                    : "text-slate-200 hover:text-[#d4af37]"
                }`}
              >
                <span>{item.title}</span>
                {isActive && (
                  <span className="block h-[2px] w-full bg-[#d4af37] rounded-full mt-0.5" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={`#${ctaId}`}
            onClick={(e) => handleNavClick(e, ctaId)}
            className={`inline-flex items-center justify-center rounded-full px-4 sm:px-6 py-2.5 text-[11px] sm:text-xs font-extrabold tracking-wider transition-all whitespace-nowrap ${
              activeId === ctaId
                ? "bg-white text-[#07182b] ring-2 ring-[#d4af37] shadow-lg scale-[1.02]"
                : "bg-gradient-to-r from-[#d4af37] via-amber-400 to-[#e2a32d] text-[#07182b] shadow-md hover:scale-[1.02]"
            }`}
          >
            {headerData.ctaButton.text}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-white/15 text-slate-200 hover:text-[#d4af37] shrink-0"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#06152a] border-t border-white/10 px-4 py-4 space-y-2 max-h-[80vh] overflow-y-auto">
          {headerData.navLinks.map((item: NavLinkItem) => {
            const sectionId = toAnchorId(item.path);
            const isActive = activeId === sectionId;

            return (
              <a
                key={item.title}
                href={`#${sectionId}`}
                onClick={(e) => handleNavClick(e, sectionId)}
                className={`block py-2 px-3 rounded-lg text-sm font-bold tracking-wide transition-colors ${
                  isActive
                    ? "bg-[#d4af37]/15 text-[#d4af37] border-l-2 border-[#d4af37]"
                    : "text-slate-200 hover:text-[#d4af37]"
                }`}
              >
                {item.title}
              </a>
            );
          })}

          <a
            href={`#${ctaId}`}
            onClick={(e) => handleNavClick(e, ctaId)}
            className={`mt-3 inline-flex w-full items-center justify-center rounded-full px-5 py-2.5 text-xs font-extrabold tracking-wider ${
              activeId === ctaId
                ? "bg-white text-[#07182b] ring-2 ring-[#d4af37]"
                : "bg-gradient-to-r from-[#d4af37] to-[#e2a32d] text-[#07182b]"
            }`}
          >
            {headerData.ctaButton.text}
          </a>
        </div>
      )}
    </header>
  );
}