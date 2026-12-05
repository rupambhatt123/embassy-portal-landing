"use client";

import React from "react";
import Link from "next/link";
import {
  Camera,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from "lucide-react";
import websiteData from "@/data/websiteData.json";
import type { DiplomaticMissionData } from "@/types/website";

function getSocialIcon(name: string) {
  const key = name.toLowerCase();
  if (key.includes("insta")) return Camera;
  if (key.includes("whats")) return MessageCircle;
  if (key.includes("twit") || key.includes("x") || key.includes("face")) {
    return Share2;
  }
  return Globe;
}

function toAnchorId(path: string): string {
  const hashIndex = path.indexOf("#");
  if (hashIndex !== -1) {
    return path.slice(hashIndex + 1).trim();
  }
  return path.replace(/^\/+|\/+$/g, "");
}

export default function Footer() {
  const typedData = websiteData as DiplomaticMissionData;
  const diplomaticSection = typedData.categories.DiplomaticMission.sections;
  const footerData = diplomaticSection.Footer.variants.DiplomaticFooter1;
  const servicesItems =
    diplomaticSection.Services.variants.DiplomaticServices1.items;
  const contact = footerData.contactDetails;

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    rawHref: string
  ) => {
    const targetId = toAnchorId(rawHref);
    if (!targetId) return;
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${targetId}`);
    }
  };

  return (
    <footer className="w-full bg-gradient-to-b from-[#07182b] via-[#06152a] to-[#040e1a] text-slate-300 pt-9 sm:pt-12 border-t border-[#d4af37]/25 overflow-hidden">
      <div className="max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 sm:gap-8">
          {/* Brand Column */}
          <div className="space-y-3 text-left">
            <Link
              href="/#home"
              onClick={(e) => handleAnchorClick(e, "/#home")}
              className="inline-flex items-center pl-0"
            >
              <img
                src={footerData.logo.src}
                alt={footerData.logo.alt}
                className="h-14 sm:h-20 lg:h-22 w-auto object-contain transition-transform duration-200 hover:scale-[1.02]"
              />
            </Link>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              {footerData.aboutText}
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {footerData.socialLinks.map((social) => {
                const Icon = getSocialIcon(social.name);
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:text-white hover:border-[#d4af37]/50 transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{social.name}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Services Column */}
          <div className="text-left">
            <h4 className="text-white text-sm sm:text-base font-serif font-bold mb-3">
              {footerData.servicesHeading}
            </h4>
            <ul className="space-y-1.5">
              {servicesItems.map((service) => (
                <li key={service.slug}>
                  <a
                    href="#services"
                    onClick={(e) => handleAnchorClick(e, "#services")}
                    className="text-xs sm:text-sm text-slate-300 hover:text-[#d4af37] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation Column */}
          <div className="text-left">
            <h4 className="text-white text-sm sm:text-base font-serif font-bold mb-3">
              {footerData.quickNavHeading}
            </h4>
            <ul className="space-y-1.5">
              {footerData.quickNavLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={`#${toAnchorId(link.href)}`}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="text-xs sm:text-sm text-slate-300 hover:text-[#d4af37] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Desk Column */}
          <div className="text-left">
            <h4 className="text-white text-sm sm:text-base font-serif font-bold mb-3">
              {footerData.contactHeading}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#d4af37] mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <a
                    href={`mailto:${contact.email.address}`}
                    className="block text-xs sm:text-sm font-semibold text-white hover:text-[#d4af37] break-all"
                  >
                    {contact.email.address}
                  </a>
                  <span className="block text-[11px] text-cyan-300">
                    {contact.email.label}
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#d4af37] mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <a
                    href={`tel:${contact.phone.number}`}
                    className="block text-xs sm:text-sm font-semibold text-white hover:text-[#d4af37]"
                  >
                    {contact.phone.number}
                  </a>
                  <span className="block text-[11px] text-cyan-300">
                    {contact.phone.label}
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#d4af37] mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <span className="block text-xs sm:text-sm font-semibold text-white">
                    {contact.address.location}
                  </span>
                  <span className="block text-[11px] text-cyan-300">
                    {contact.address.label}
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-[#d4af37]/20 py-3.5 sm:py-4 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1700px] mx-auto text-center sm:text-left">
          <p className="text-[11px] sm:text-xs text-slate-300 break-words">
            {footerData.legal.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
